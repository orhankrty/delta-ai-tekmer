import { TOUR_SCENES } from '../data/tour-scenes.js';
import { announceA11y, prefersReducedMotion, showToast } from '../core/utils.js';
import { registerFrameTask, unregisterFrameTask } from '../core/frame-bus.js';

let viewerInstance = null;
let virtualTourPlugin = null;
let markersPlugin = null;
let sphereLoading = false;
let activeSceneId = resolveInitialScene();
let viewMode = resolveInitialMode();
let guidedTourActive = false;
let guidedTimer = 0;
let cinemaWide = false;
let stageVisible = true;
let stageWidth = 900;
let stageHeight = 520;
let lastRadarDeg = null;
let breathPhase = 0;
let panX = 0;
let panY = 0;
let velX = 0;
let velY = 0;
let zoom = 1.12;
let dragging = false;
let dragStartX = 0;
let dragStartY = 0;
let lastPtrX = 0;
let lastPtrY = 0;
let panStartX = 0;
let panStartY = 0;
let activeMarkerId = null;

const visitedScenes = new Set([activeSceneId]);
const panoCache = new Map();
const imageCache = new Map();

const COMPASS_DIRS = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];

document.addEventListener('DOMContentLoaded', () => {
  renderFloorplan();
  renderSpaceDeck();
  bindStageInteractions();
  bindControls();
  bindRailTabs();
  observeStageGeometry();
  applyViewMode(viewMode, false);
  syncAllUI(activeSceneId);
  renderArchScene(activeSceneId, false);
  syncStageLoop();
});

function resolveInitialScene() {
  const param = new URLSearchParams(window.location.search).get('oda') || window.location.hash.replace('#', '');
  const match = TOUR_SCENES.find((s) => s.id === param);
  return match ? match.id : TOUR_SCENES[0]?.id || 'giris-danisma';
}

function resolveInitialMode() {
  const scene = TOUR_SCENES.find((s) => s.id === activeSceneId);
  return scene?.ready ? 'sphere' : 'stage';
}

function observeStageGeometry() {
  const stage = document.getElementById('tourArchStage');
  const cockpit = document.getElementById('tourCockpit');
  if (!stage) return;

  const measure = () => {
    stageWidth = Math.max(1, stage.clientWidth);
    stageHeight = Math.max(1, stage.clientHeight);
    applyStageTransform(false);
  };

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
  }
  measure();

  if ('IntersectionObserver' in window && cockpit) {
    const io = new IntersectionObserver(
      (entries) => {
        stageVisible = Boolean(entries[0]?.isIntersecting);
        syncStageLoop();
      },
      { threshold: 0.02 }
    );
    io.observe(cockpit);
  }

  window.addEventListener('tekmer:motionchange', () => syncStageLoop());
}

function loadRoomImage(src) {
  if (imageCache.has(src)) return imageCache.get(src);
  const p = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  imageCache.set(src, p);
  return p;
}

async function buildCleanSphereTexture(scene) {
  if (panoCache.has(scene.id)) return panoCache.get(scene.id);
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0.0, '#050d24');
  bg.addColorStop(0.24, '#0c1d52');
  bg.addColorStop(0.5, '#133165');
  bg.addColorStop(0.76, '#0a193f');
  bg.addColorStop(1.0, '#040a1a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const img = await loadRoomImage(scene.fallbackImage);
  if (img && img.naturalWidth > 0) {
    const bandY = Math.round(height * 0.12);
    const bandH = Math.round(height * 0.76);
    const halfW = width / 2;
    const qW = width / 4;

    ctx.drawImage(img, qW, bandY, halfW, bandH);
    ctx.save();
    ctx.translate(qW, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(img, 0, bandY, halfW, bandH);
    ctx.restore();
    ctx.save();
    ctx.translate(width + qW, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(img, 0, bandY, halfW, bandH);
    ctx.restore();

    const topFade = ctx.createLinearGradient(0, 0, 0, height * 0.28);
    topFade.addColorStop(0, 'rgba(5, 13, 36, 0.96)');
    topFade.addColorStop(0.6, 'rgba(10, 24, 62, 0.45)');
    topFade.addColorStop(1, 'rgba(10, 24, 62, 0)');
    ctx.fillStyle = topFade;
    ctx.fillRect(0, 0, width, height * 0.3);

    const botFade = ctx.createLinearGradient(0, height * 0.72, 0, height);
    botFade.addColorStop(0, 'rgba(5, 13, 36, 0)');
    botFade.addColorStop(0.55, 'rgba(5, 13, 36, 0.55)');
    botFade.addColorStop(1, 'rgba(4, 10, 26, 0.98)');
    ctx.fillStyle = botFade;
    ctx.fillRect(0, height * 0.7, width, height * 0.3);
  }

  const url = canvas.toDataURL('image/jpeg', 0.9);
  panoCache.set(scene.id, url);
  return url;
}

function clampPan() {
  const maxX = ((zoom - 1) * stageWidth) / (2 * zoom);
  const maxY = ((zoom - 1) * stageHeight) / (2 * zoom);
  panX = Math.max(-maxX, Math.min(maxX, panX));
  panY = Math.max(-maxY, Math.min(maxY, panY));
}

function applyStageTransform(smooth = false) {
  const canvas = document.getElementById('tourArchCanvas');
  if (!canvas) return;
  clampPan();
  canvas.classList.toggle('is-smooth', smooth && !prefersReducedMotion());
  canvas.style.setProperty('--stage-zoom', zoom.toFixed(3));
  canvas.style.setProperty('--stage-pan-x', `${panX.toFixed(1)}px`);
  canvas.style.setProperty('--stage-pan-y', `${panY.toFixed(1)}px`);

  const maxX = Math.max(1, ((zoom - 1) * stageWidth) / (2 * zoom));
  const yawDeg = Math.round((((-panX / maxX) * 48) % 360 + 360) % 360);
  updateFloorplanRadar(yawDeg);
}

function syncStageLoop() {
  const shouldRun = stageVisible && viewMode === 'stage' && !prefersReducedMotion();
  if (shouldRun) {
    registerFrameTask('tour-stage-physics', tickStagePhysics);
  } else {
    unregisterFrameTask('tour-stage-physics');
  }
}

function tickStagePhysics(_now, dt) {
  if (viewMode !== 'stage' || !stageVisible || prefersReducedMotion()) {
    syncStageLoop();
    return;
  }

  if (dragging) return;

  if (Math.abs(velX) > 0.15 || Math.abs(velY) > 0.15) {
    panX += velX * dt;
    panY += velY * dt;
    const decay = Math.pow(0.9, dt);
    velX *= decay;
    velY *= decay;
    applyStageTransform(false);
    return;
  }

  if (!activeMarkerId) {
    breathPhase += dt * (guidedTourActive ? 0.0085 : 0.0036);
    const amp = Math.min(26, ((zoom - 1) * stageWidth) / (2.8 * zoom));
    panX = Math.sin(breathPhase) * amp;
    applyStageTransform(false);
  }
}

function renderArchScene(sceneId, animate = true) {
  const scene = TOUR_SCENES.find((s) => s.id === sceneId) || TOUR_SCENES[0];
  const img = document.getElementById('tourArchImage');
  const pinsLayer = document.getElementById('tourPinsLayer');
  const portalsBar = document.getElementById('tourPortalsBar');
  if (!scene || !img) return;

  hidePinPopover();
  panX = 0;
  panY = 0;
  velX = 0;
  velY = 0;
  zoom = 1.12;
  breathPhase = 0;

  if (animate && !prefersReducedMotion()) {
    img.classList.add('is-swapping');
    setTimeout(() => {
      img.src = scene.fallbackImage;
      img.alt = scene.name;
      applyStageTransform(false);
      requestAnimationFrame(() => img.classList.remove('is-swapping'));
    }, 140);
  } else {
    img.src = scene.fallbackImage;
    img.alt = scene.name;
    applyStageTransform(false);
  }

  if (pinsLayer) {
    pinsLayer.innerHTML = (scene.markers || [])
      .map(
        (m) => `
        <button type="button" class="tour-stage-pin" data-pin-id="${m.id}" data-x="${m.stagePos?.x ?? 50}" data-y="${m.stagePos?.y ?? 50}" aria-label="${m.tooltip}">
          <span class="tour-stage-pin__ring" aria-hidden="true"></span>
          <span class="tour-stage-pin__dot" aria-hidden="true"><i class="bi bi-plus-lg"></i></span>
          <span class="tour-stage-pin__label">${m.tooltip}</span>
        </button>`
      )
      .join('');

    pinsLayer.querySelectorAll('.tour-stage-pin').forEach((pin) => {
      pin.style.setProperty('--pin-x', `${pin.dataset.x}%`);
      pin.style.setProperty('--pin-y', `${pin.dataset.y}%`);
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        focusSceneMarker(scene, pin.dataset.pinId);
      });
    });
  }

  const byId = new Map(TOUR_SCENES.map((s) => [s.id, s]));
  const portalMarkup = (scene.links || [])
    .map((lnk) => {
      const target = byId.get(lnk.nodeId);
      if (!target) return '';
      return `
        <button type="button" class="tour-portal-pill" data-portal-room="${target.id}">
          <i class="bi ${target.icon}" aria-hidden="true"></i>
          <span>${target.shortName}</span>
          <i class="bi bi-arrow-right-short" aria-hidden="true"></i>
        </button>`;
    })
    .join('');

  if (portalsBar) {
    portalsBar.innerHTML = portalMarkup;
    portalsBar.querySelectorAll('[data-portal-room]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectScene(btn.dataset.portalRoom);
      });
    });
  }

  const railPortals = document.getElementById('tourRailPortals');
  if (railPortals) {
    railPortals.innerHTML = (scene.links || [])
      .map((lnk) => {
        const target = byId.get(lnk.nodeId);
        if (!target) return '';
        return `
          <button type="button" class="tour-hotspot-chip" data-portal-room="${target.id}">
            <i class="bi ${target.icon}" aria-hidden="true"></i>
            <span>${target.shortName}</span>
          </button>`;
      })
      .join('');
    railPortals.querySelectorAll('[data-portal-room]').forEach((btn) => {
      btn.addEventListener('click', () => selectScene(btn.dataset.portalRoom));
    });
  }
}

function focusSceneMarker(scene, markerId) {
  const marker = (scene.markers || []).find((m) => m.id === markerId);
  if (!marker) return;
  activeMarkerId = markerId;
  velX = 0;
  velY = 0;

  if (viewMode === 'sphere' && viewerInstance) {
    viewerInstance.animate({
      yaw: marker.position.yaw,
      pitch: marker.position.pitch,
      speed: prefersReducedMotion() ? 0 : '3rpm'
    });
    try {
      markersPlugin?.gotoMarker(`${scene.id}-${marker.id}`, prefersReducedMotion() ? 0 : 600);
    } catch {

    }
    return;
  }

  if (marker.stagePos) {
    zoom = Math.max(zoom, 1.24);
    panX = ((50 - marker.stagePos.x) / 100) * stageWidth * 0.45;
    panY = ((50 - marker.stagePos.y) / 100) * stageHeight * 0.35;
    applyStageTransform(true);
  }

  document.querySelectorAll('.tour-stage-pin').forEach((el) => {
    el.classList.toggle('is-open', el.dataset.pinId === markerId);
  });

  const pop = document.getElementById('tourPinPopover');
  const titleEl = document.getElementById('tourPinPopoverTitle');
  const bodyEl = document.getElementById('tourPinPopoverBody');
  if (pop && titleEl && bodyEl) {
    titleEl.textContent = marker.tooltip;
    bodyEl.textContent = marker.content;
    pop.hidden = false;
  }
}

function hidePinPopover() {
  activeMarkerId = null;
  const pop = document.getElementById('tourPinPopover');
  if (pop) pop.hidden = true;
  document.querySelectorAll('.tour-stage-pin.is-open').forEach((el) => el.classList.remove('is-open'));
}

async function ensureSphereViewer() {
  if (viewerInstance || sphereLoading) return;
  const container = document.getElementById('tekmerTourViewer');
  if (!container) return;
  sphereLoading = true;

  try {
    const [{ Viewer }, { MarkersPlugin }, { VirtualTourPlugin }] = await Promise.all([
      import('@photo-sphere-viewer/core'),
      import('@photo-sphere-viewer/markers-plugin'),
      import('@photo-sphere-viewer/virtual-tour-plugin')
    ]);

    const buildNode = async (scene) => ({
      id: scene.id,
      name: scene.name,
      panorama: scene.ready ? scene.panorama : await buildCleanSphereTexture(scene),
      caption: `${scene.name} — ${scene.capacity}`,
      links: scene.links || [],
      markers: (scene.markers || []).map((m) => ({
        id: `${scene.id}-${m.id}`,
        position: m.position,
        html: `<div class="tekmer-psv-pin" title="${m.tooltip}"><i class="bi bi-info-lg"></i></div>`,
        size: { width: 34, height: 34 },
        tooltip: { content: m.tooltip, position: 'top center' },
        content: `<h3 class="h6 fw-bold mb-1">${m.tooltip}</h3><p class="small mb-0">${m.content}</p>`
      })),
      sphereCorrection: { pan: scene.defaultYaw || '0deg' }
    });

    viewerInstance = new Viewer({
      container,
      defaultYaw: '0deg',
      defaultPitch: '0deg',
      defaultZoomLvl: 48,
      loadingTxt: '360° Küre Hazırlanıyor...',
      navbar: false,
      keyboard: 'always',
      plugins: [
        [MarkersPlugin, {}],
        [
          VirtualTourPlugin,
          {
            dataMode: 'server',
            positionMode: 'manual',
            renderMode: '3d',
            getNode: (nodeId) => buildNode(TOUR_SCENES.find((s) => s.id === nodeId) || TOUR_SCENES[0]),
            transitionOptions: () =>
              prefersReducedMotion()
                ? { showLoader: false, speed: 0, effect: 'fade' }
                : { showLoader: false, speed: '15rpm', effect: 'fade' }
          }
        ]
      ]
    });

    virtualTourPlugin = viewerInstance.getPlugin(VirtualTourPlugin);
    markersPlugin = viewerInstance.getPlugin(MarkersPlugin);
    await virtualTourPlugin.setCurrentNode(activeSceneId);

    viewerInstance.addEventListener('position-updated', ({ position }) => {
      const deg = Math.round((((position.yaw * 180) / Math.PI) % 360 + 360) % 360);
      updateFloorplanRadar(deg);
    });

    virtualTourPlugin.addEventListener('node-changed', ({ node }) => {
      if (node.id === activeSceneId) return;
      activeSceneId = node.id;
      visitedScenes.add(node.id);
      syncAllUI(node.id);
      renderArchScene(node.id, false);
      announceSceneChange(node.name);
    });
  } catch {
    applyViewMode('stage', false);
  } finally {
    sphereLoading = false;
  }
}

function applyViewMode(mode, notify = true) {
  viewMode = mode === 'sphere' ? 'sphere' : 'stage';
  const archEl = document.getElementById('tourArchStage');
  const sphereEl = document.getElementById('tekmerTourViewer');
  const stageBtn = document.getElementById('tourModeStageBtn');
  const sphereBtn = document.getElementById('tourModeSphereBtn');

  if (archEl) archEl.hidden = viewMode !== 'stage';
  if (sphereEl) sphereEl.hidden = viewMode !== 'sphere';
  stageBtn?.setAttribute('aria-pressed', String(viewMode === 'stage'));
  sphereBtn?.setAttribute('aria-pressed', String(viewMode === 'sphere'));

  if (viewMode === 'sphere') {
    syncStageLoop();
    ensureSphereViewer().then(() => {
      virtualTourPlugin?.setCurrentNode(activeSceneId).catch(() => {});
      viewerInstance?.autoSize?.();
    });
    if (notify) announceA11y('360 derece küre görünümüne geçildi.', 'tourLiveAnnouncer');
  } else {
    renderArchScene(activeSceneId, false);
    syncStageLoop();
    if (notify) announceA11y('Ekosistem sahne görünümüne geçildi.', 'tourLiveAnnouncer');
  }
}

function toggleCinemaWide() {
  const cockpit = document.getElementById('tourCockpit');
  const btn = document.getElementById('tourCinemaBtn');
  if (!cockpit) return;
  cinemaWide = !cinemaWide;
  cockpit.classList.toggle('is-cinema-wide', cinemaWide);
  btn?.setAttribute('aria-pressed', String(cinemaWide));
  setTimeout(() => {
    viewerInstance?.autoSize?.();
  }, 320);
}

function bindRailTabs() {
  const tabs = Array.from(document.querySelectorAll('[data-rail-tab]'));
  const overview = document.getElementById('tourPanelOverview');
  const hotspots = document.getElementById('tourPanelHotspots');
  if (!tabs.length || !overview || !hotspots) return;

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.railTab;
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t === btn)));
      overview.hidden = target !== 'overview';
      hotspots.hidden = target !== 'hotspots';
    });
  });
}

function bindStageInteractions() {
  const stage = document.getElementById('tourArchStage');
  if (!stage) return;

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    dragging = true;
    velX = 0;
    velY = 0;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    panStartX = panX;
    panStartY = panY;
    stage.classList.add('is-dragging');
    stage.setPointerCapture?.(e.pointerId);
    if (guidedTourActive) stopGuidedTour();
  });

  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    velX = (e.clientX - lastPtrX) * 0.65;
    velY = (e.clientY - lastPtrY) * 0.65;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    panX = panStartX + (e.clientX - dragStartX);
    panY = panStartY + (e.clientY - dragStartY);
    applyStageTransform(false);
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-dragging');
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  stage.addEventListener(
    'wheel',
    (e) => {
      if (!e.ctrlKey && Math.abs(e.deltaY) < 4) return;
      if (e.ctrlKey) {
        e.preventDefault();
        zoom = Math.max(1.0, Math.min(1.6, zoom - Math.sign(e.deltaY) * 0.08));
        applyStageTransform(false);
      }
    },
    { passive: false }
  );

  stage.addEventListener('dblclick', (e) => {
    if (e.target.closest('button')) return;
    zoom = zoom > 1.25 ? 1.12 : 1.38;
    if (zoom === 1.12) {
      panX = 0;
      panY = 0;
    }
    velX = 0;
    velY = 0;
    applyStageTransform(true);
  });

  stage.addEventListener('click', (e) => {
    if (!e.target.closest('.tour-stage-pin') && !e.target.closest('.tour-pin-popover')) {
      hidePinPopover();
    }
  });

  document.getElementById('tourPinPopoverClose')?.addEventListener('click', hidePinPopover);
}

function renderFloorplan() {
  const wrap = document.getElementById('tourFloorplanWrap');
  if (!wrap) return;

  const byId = new Map(TOUR_SCENES.map((s) => [s.id, s]));
  const drawn = new Set();
  const linksSvg = [];

  TOUR_SCENES.forEach((s) => {
    (s.links || []).forEach((lnk) => {
      const target = byId.get(lnk.nodeId);
      if (!target) return;
      const key = [s.id, target.id].sort().join('--');
      if (drawn.has(key)) return;
      drawn.add(key);
      linksSvg.push(
        `<line class="fp-link" data-fp-a="${s.id}" data-fp-b="${target.id}" x1="${s.floor.x}" y1="${s.floor.y}" x2="${target.floor.x}" y2="${target.floor.y}" />`
      );
    });
  });

  const nodesSvg = TOUR_SCENES.map(
    (s) => `
      <g class="fp-node" data-tour-room="${s.id}" role="button" tabindex="0" aria-label="${s.name}">
        <circle class="fp-node__pulse" cx="${s.floor.x}" cy="${s.floor.y}" r="11" />
        <circle class="fp-node__ring" cx="${s.floor.x}" cy="${s.floor.y}" r="9.5" />
        <circle class="fp-node__core" cx="${s.floor.x}" cy="${s.floor.y}" r="3.8" />
        <text class="fp-node__label" x="${s.floor.x}" y="${s.floor.y + 21}">${s.shortName}</text>
      </g>`
  ).join('');

  const initScene = byId.get(activeSceneId) || TOUR_SCENES[0];

  wrap.innerHTML = `
    <svg class="tour-floorplan-svg" viewBox="0 0 340 248" role="img" aria-label="DELTA AI TEKMER 8 istasyonlu ekosistem haritası">
      <defs>
        <pattern id="fpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(108,214,255,0.08)" stroke-width="0.8"/>
        </pattern>
        <radialGradient id="tourFovGrad" cx="50%" cy="100%" r="100%">
          <stop offset="0%" stop-color="#29bdf5" stop-opacity="0.58"/>
          <stop offset="100%" stop-color="#29bdf5" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="340" height="248" fill="url(#fpGrid)" />
      <path class="fp-shell" d="M 32 72 L 135 28 L 235 28 L 310 66 L 310 190 L 222 232 L 118 232 L 32 198 Z" />
      <text class="fp-zone" x="42" y="54">KULUÇKA</text>
      <text class="fp-zone" x="252" y="54">SANAYİ</text>
      <text class="fp-zone" x="128" y="20">MİLLÎ TEKNOLOJİ</text>
      ${linksSvg.join('')}
      <g id="tourFovGroup" transform="translate(${initScene.floor.x}, ${initScene.floor.y}) rotate(0)">
        <path d="M 0 0 L -22 -44 A 48 48 0 0 1 22 -44 Z" fill="url(#tourFovGrad)" />
      </g>
      ${nodesSvg}
    </svg>`;

  wrap.addEventListener('click', (e) => {
    const node = e.target.closest('[data-tour-room]');
    if (node) selectScene(node.dataset.tourRoom);
  });
  wrap.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const node = e.target.closest('[data-tour-room]');
    if (!node) return;
    e.preventDefault();
    selectScene(node.dataset.tourRoom);
  });
}

function renderSpaceDeck() {
  const deck = document.getElementById('tourSpaceDeck');
  if (!deck) return;

  deck.innerHTML = TOUR_SCENES.map(
    (s, idx) => `
      <button type="button" class="tour-strip-card" data-tour-room="${s.id}" aria-current="${s.id === activeSceneId}">
        <span class="tour-strip-card__thumb">
          <img src="${s.fallbackImage}" alt="" width="120" height="76" loading="${idx < 4 ? 'eager' : 'lazy'}" decoding="async">
          <span class="tour-strip-card__check" aria-hidden="true"><i class="bi bi-check-lg"></i></span>
        </span>
        <span class="tour-strip-card__meta">
          <span class="tour-strip-card__num" data-no-i18n>${String(idx + 1).padStart(2, '0')}</span>
          <span class="tour-strip-card__name">${s.shortName}</span>
        </span>
      </button>`
  ).join('');

  deck.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tour-room]');
    if (btn) selectScene(btn.dataset.tourRoom);
  });
}

function bindControls() {
  document.getElementById('tourPrevBtn')?.addEventListener('click', () => stepScene(-1));
  document.getElementById('tourNextBtn')?.addEventListener('click', () => stepScene(1));
  document.getElementById('tourGuidedBtn')?.addEventListener('click', toggleGuidedTour);
  document.getElementById('tourModeStageBtn')?.addEventListener('click', () => applyViewMode('stage'));
  document.getElementById('tourModeSphereBtn')?.addEventListener('click', () => applyViewMode('sphere'));
  document.getElementById('tourCinemaBtn')?.addEventListener('click', toggleCinemaWide);

  document.getElementById('tourZoomInBtn')?.addEventListener('click', () => {
    if (viewMode === 'sphere' && viewerInstance) {
      viewerInstance.zoom(Math.min(95, (viewerInstance.getZoomLevel?.() || 50) + 14));
      return;
    }
    zoom = Math.min(1.6, zoom + 0.14);
    applyStageTransform(true);
  });

  document.getElementById('tourZoomOutBtn')?.addEventListener('click', () => {
    if (viewMode === 'sphere' && viewerInstance) {
      viewerInstance.zoom(Math.max(10, (viewerInstance.getZoomLevel?.() || 50) - 14));
      return;
    }
    zoom = Math.max(1.0, zoom - 0.14);
    applyStageTransform(true);
  });

  document.getElementById('tourResetViewBtn')?.addEventListener('click', () => {
    hidePinPopover();
    if (viewMode === 'sphere' && viewerInstance) {
      const scene = TOUR_SCENES.find((s) => s.id === activeSceneId);
      viewerInstance.animate({
        yaw: scene?.defaultYaw || '0deg',
        pitch: scene?.defaultPitch || '0deg',
        zoom: 48,
        speed: prefersReducedMotion() ? 0 : '4rpm'
      });
      return;
    }
    panX = 0;
    panY = 0;
    velX = 0;
    velY = 0;
    zoom = 1.12;
    applyStageTransform(true);
  });

  document.getElementById('tourShareBtn')?.addEventListener('click', async () => {
    const COPIED = {
      tr: 'İstasyon bağlantısı kopyalandı',
      en: 'Station link copied',
      de: 'Stations-Link kopiert',
      ar: 'تم نسخ رابط المحطة'
    };
    const url = `${window.location.origin}${window.location.pathname}?oda=${activeSceneId}`;
    const lang = document.documentElement.lang || 'tr';
    try {
      await navigator.clipboard?.writeText(url);
      showToast(COPIED[lang] || COPIED.tr, 'bi-link-45deg');
    } catch {
      showToast(url, 'bi-link-45deg');
    }
  });

  document.getElementById('tourFullscreenBtn')?.addEventListener('click', toggleFullscreen);

  document.addEventListener('keydown', (e) => {
    const ae = document.activeElement;
    if (ae && (['INPUT', 'TEXTAREA', 'SELECT'].includes(ae.tagName) || ae.isContentEditable)) return;
    if (e.key === '[') stepScene(-1);
    else if (e.key === ']') stepScene(1);
    else if (e.key === 'Escape') hidePinPopover();
    else if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey) toggleFullscreen();
    else if (e.key.toLowerCase() === 'c' && !e.ctrlKey && !e.metaKey && !e.altKey) toggleCinemaWide();
    else if (e.key.toLowerCase() === 'm' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      applyViewMode(viewMode === 'stage' ? 'sphere' : 'stage');
    } else if (e.key === ' ' && ae?.closest('.tour-stage-wrap')) {
      e.preventDefault();
      toggleGuidedTour();
    }
  });
}

function toggleFullscreen() {
  const cockpit = document.getElementById('tourCockpit');
  if (!cockpit) return;
  if (document.fullscreenElement) document.exitFullscreen?.();
  else cockpit.requestFullscreen?.().catch(() => {});
}

function restartGuidedBar() {
  const bar = document.getElementById('tourGuidedProgress');
  if (!bar) return;
  bar.classList.remove('is-running');
  void bar.offsetWidth;
  if (guidedTourActive) bar.classList.add('is-running');
}

function toggleGuidedTour() {
  if (guidedTourActive) {
    stopGuidedTour();
    return;
  }
  guidedTourActive = true;
  const btn = document.getElementById('tourGuidedBtn');
  if (btn) {
    btn.setAttribute('aria-pressed', 'true');
    btn.innerHTML = '<i class="bi bi-pause-circle-fill" aria-hidden="true"></i><span class="d-none d-lg-inline">Turu Durdur</span>';
  }
  restartGuidedBar();
  const advance = () => {
    if (!guidedTourActive) return;
    stepScene(1, true);
    restartGuidedBar();
    guidedTimer = setTimeout(advance, 6500);
  };
  guidedTimer = setTimeout(advance, 6500);
}

function stopGuidedTour() {
  clearTimeout(guidedTimer);
  guidedTourActive = false;
  const btn = document.getElementById('tourGuidedBtn');
  if (btn) {
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = '<i class="bi bi-play-circle-fill" aria-hidden="true"></i><span class="d-none d-lg-inline">Rehberli Tur</span>';
  }
  document.getElementById('tourGuidedProgress')?.classList.remove('is-running');
}

function stepScene(delta, keepGuided = false) {
  const idx = TOUR_SCENES.findIndex((s) => s.id === activeSceneId);
  const nextIdx = (idx + delta + TOUR_SCENES.length) % TOUR_SCENES.length;
  selectScene(TOUR_SCENES[nextIdx].id, keepGuided);
}

function selectScene(sceneId, keepGuided = false) {
  const scene = TOUR_SCENES.find((s) => s.id === sceneId);
  if (!scene) return;
  if (!keepGuided && guidedTourActive) stopGuidedTour();
  activeSceneId = sceneId;
  lastRadarDeg = null;
  visitedScenes.add(sceneId);
  syncAllUI(sceneId);
  renderArchScene(sceneId, true);
  if (viewMode === 'sphere' && virtualTourPlugin) {
    virtualTourPlugin.setCurrentNode(sceneId).catch(() => {});
  }
  announceSceneChange(scene.name);
}

function syncAllUI(sceneId) {
  const idx = TOUR_SCENES.findIndex((s) => s.id === sceneId);
  const scene = TOUR_SCENES[idx] || TOUR_SCENES[0];
  if (!scene) return;

  document.querySelectorAll('[data-tour-room]').forEach((el) => {
    const isActive = el.dataset.tourRoom === sceneId;
    const isVisited = visitedScenes.has(el.dataset.tourRoom);
    el.setAttribute('aria-current', String(isActive));
    el.classList.toggle('is-active', isActive);
    el.classList.toggle('is-visited', isVisited);
    if (isActive && el.classList.contains('tour-strip-card')) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
    }
  });

  document.querySelectorAll('.fp-link').forEach((line) => {
    const connected = line.dataset.fpA === sceneId || line.dataset.fpB === sceneId;
    line.classList.toggle('is-connected', connected);
  });

  const stepEl = document.getElementById('tourRoomStepLabel');
  const hudName = document.getElementById('tourRoomHudName');
  const visitedBadge = document.getElementById('tourVisitedCount');
  const visitedBar = document.getElementById('tourVisitedBar');
  const hotspotCountEl = document.getElementById('tourHotspotCount');

  if (stepEl) stepEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(TOUR_SCENES.length).padStart(2, '0')}`;
  if (hudName) hudName.textContent = scene.name;
  if (visitedBadge) visitedBadge.textContent = `${visitedScenes.size} / ${TOUR_SCENES.length} Keşfedildi`;
  if (visitedBar) visitedBar.value = visitedScenes.size;
  if (hotspotCountEl) hotspotCountEl.textContent = String((scene.markers || []).length);

  const titleEl = document.getElementById('tourActiveTitle');
  const capEl = document.getElementById('tourActiveCapacity');
  const descEl = document.getElementById('tourActiveDesc');
  const specsWrap = document.getElementById('tourSpecsList');
  const hotspotsWrap = document.getElementById('tourHotspotsList');

  if (titleEl) titleEl.textContent = scene.name;
  if (capEl) capEl.textContent = scene.capacity;
  if (descEl) descEl.textContent = scene.description;

  if (specsWrap) {
    specsWrap.innerHTML = (scene.specs || []).map((sp) => `<span class="tour-spec-pill">${sp}</span>`).join('');
  }

  if (hotspotsWrap) {
    hotspotsWrap.innerHTML = (scene.markers || [])
      .map(
        (m) => `
          <button type="button" class="tour-hotspot-chip" data-focus-pin="${m.id}">
            <i class="bi bi-geo-alt-fill" aria-hidden="true"></i>
            <span>${m.tooltip}</span>
          </button>`
      )
      .join('');

    hotspotsWrap.querySelectorAll('[data-focus-pin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (guidedTourActive) stopGuidedTour();
        focusSceneMarker(scene, btn.dataset.focusPin);
      });
    });
  }

  updateFloorplanRadar(0);
}

function updateFloorplanRadar(deg) {
  const norm = ((Math.round(deg) % 360) + 360) % 360;
  if (norm === lastRadarDeg) return;
  lastRadarDeg = norm;

  const fovGroup = document.getElementById('tourFovGroup');
  const scene = TOUR_SCENES.find((s) => s.id === activeSceneId);
  if (fovGroup && scene?.floor) {
    fovGroup.setAttribute('transform', `translate(${scene.floor.x}, ${scene.floor.y}) rotate(${norm})`);
  }

  const compassEl = document.getElementById('tourCompassText');
  if (compassEl) {
    const dir = COMPASS_DIRS[Math.round(norm / 45) % 8];
    compassEl.textContent = `${dir} • ${norm}°`;
  }
}

function announceSceneChange(sceneName) {
  announceA11y(`Sanal turda ${sceneName} alanına geçildi.`, 'tourLiveAnnouncer');
}
