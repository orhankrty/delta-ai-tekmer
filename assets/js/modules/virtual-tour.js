import { TOUR_SCENES } from '../data/tour-scenes.js';
import { announceA11y, prefersReducedMotion, showToast } from '../core/utils.js';

let viewerInstance = null;
let virtualTourPlugin = null;
let markersPlugin = null;
let activeSceneId = resolveInitialScene();
let autoOrbitActive = false;
let guidedTourActive = false;
let orbitRaf = 0;
let lastOrbitTs = 0;
let guidedTimer = 0;
let currentYawRad = 0;
let radarRaf = 0;

const visitedScenes = new Set([activeSceneId]);
const panoCache = new Map();
const imageCache = new Map();

document.addEventListener('DOMContentLoaded', () => {
  renderRoomSidebar();
  renderFloorplan();
  renderFilmstrip();
  renderDockDots();
  bindControls();
  syncAllUI(activeSceneId);
  initPhotoSphereTour();
});

function resolveInitialScene() {
  const param = new URLSearchParams(window.location.search).get('oda') || window.location.hash.replace('#', '');
  const match = TOUR_SCENES.find((s) => s.id === param);
  return match ? match.id : TOUR_SCENES[0]?.id || 'lobi';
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

async function buildPhotorealisticPanorama(scene) {
  if (panoCache.has(scene.id)) return panoCache.get(scene.id);

  const width = 2048;
  const height = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const baseGrad = ctx.createLinearGradient(0, 0, 0, height);
  baseGrad.addColorStop(0.0, '#040b1d');
  baseGrad.addColorStop(0.24, '#0b1a4a');
  baseGrad.addColorStop(0.5, '#123062');
  baseGrad.addColorStop(0.76, '#09183b');
  baseGrad.addColorStop(1.0, '#030816');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  const img = await loadRoomImage(scene.fallbackImage);
  if (img && img.naturalWidth > 0) {
    const bandY = Math.round(height * 0.14);
    const bandH = Math.round(height * 0.72);
    const halfW = width / 2;

    ctx.save();
    ctx.drawImage(img, 0, bandY, halfW, bandH);
    ctx.translate(width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(img, 0, bandY, halfW, bandH);
    ctx.restore();

    const topShade = ctx.createLinearGradient(0, 0, 0, height * 0.32);
    topShade.addColorStop(0, 'rgba(5, 13, 35, 0.96)');
    topShade.addColorStop(0.52, 'rgba(8, 22, 58, 0.62)');
    topShade.addColorStop(1, 'rgba(8, 22, 58, 0)');
    ctx.fillStyle = topShade;
    ctx.fillRect(0, 0, width, height * 0.34);

    const botShade = ctx.createLinearGradient(0, height * 0.68, 0, height);
    botShade.addColorStop(0, 'rgba(5, 13, 35, 0)');
    botShade.addColorStop(0.5, 'rgba(5, 13, 35, 0.68)');
    botShade.addColorStop(1, 'rgba(4, 10, 26, 0.98)');
    ctx.fillStyle = botShade;
    ctx.fillRect(0, height * 0.66, width, height * 0.34);
  }

  ctx.strokeStyle = 'rgba(108, 214, 255, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(108, 214, 255, 0.35)';
  for (let i = 0; i < 24; i += 1) {
    const x = (width / 24) * i;
    const major = i % 6 === 0;
    ctx.beginPath();
    ctx.moveTo(x, height / 2 - (major ? 10 : 5));
    ctx.lineTo(x, height / 2 + (major ? 10 : 5));
    ctx.stroke();
  }

  const cardinals = [
    [width * 0.5, 'K • 0°'],
    [width * 0.75, 'D • 90°'],
    [width * 0.04, 'G • 180°'],
    [width * 0.25, 'B • 270°']
  ];
  ctx.font = '600 15px Poppins, Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
  cardinals.forEach(([x, lbl]) => ctx.fillText(lbl, x, height / 2 + 28));

  const url = canvas.toDataURL('image/jpeg', 0.86);
  panoCache.set(scene.id, url);
  return url;
}

function buildSceneMarkers(scene) {
  return (scene.markers || []).map((m) => ({
    id: `${scene.id}-${m.id}`,
    position: m.position,
    html: `<div class="tekmer-psv-pin" title="${m.tooltip}"><i class="bi bi-info-lg"></i></div>`,
    size: { width: 34, height: 34 },
    tooltip: { content: m.tooltip, position: 'top center' },
    content: `<h3 class="h6 fw-bold mb-1">${m.tooltip}</h3><p class="small mb-0">${m.content}</p>`
  }));
}

async function initPhotoSphereTour() {
  const container = document.getElementById('tekmerTourViewer');
  if (!container) return;

  try {
    const [{ Viewer }, { MarkersPlugin }, { VirtualTourPlugin }] = await Promise.all([
      import('@photo-sphere-viewer/core'),
      import('@photo-sphere-viewer/markers-plugin'),
      import('@photo-sphere-viewer/virtual-tour-plugin')
    ]);

    const buildNode = async (scene) => ({
      id: scene.id,
      name: scene.name,
      panorama: scene.ready ? scene.panorama : await buildPhotorealisticPanorama(scene),
      caption: `${scene.name} — ${scene.capacity}`,
      links: scene.links || [],
      markers: buildSceneMarkers(scene),
      sphereCorrection: { pan: scene.defaultYaw || '0deg' }
    });

    viewerInstance = new Viewer({
      container,
      defaultYaw: '0deg',
      defaultPitch: '0deg',
      defaultZoomLvl: 45,
      loadingTxt: '360° Mekân Yükleniyor...',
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
            getNode: (nodeId) => {
              const scene = TOUR_SCENES.find((s) => s.id === nodeId) || TOUR_SCENES[0];
              return buildNode(scene);
            },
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
      currentYawRad = position.yaw || 0;
      if (!radarRaf) {
        radarRaf = requestAnimationFrame(() => {
          radarRaf = 0;
          updateCompassAndRadar();
        });
      }
    });

    container.addEventListener('pointerdown', () => {
      if (autoOrbitActive || guidedTourActive) stopAutomation();
    });

    virtualTourPlugin.addEventListener('node-changed', ({ node }) => {
      activeSceneId = node.id;
      visitedScenes.add(node.id);
      syncAllUI(node.id);
      announceSceneChange(node.name);
    });

    const scheduleIdle = window.requestIdleCallback || ((fn) => setTimeout(fn, 240));
    const pending = TOUR_SCENES.filter((s) => !s.ready && s.id !== activeSceneId);
    const warmNext = () => {
      const next = pending.shift();
      if (!next) return;
      buildPhotorealisticPanorama(next).finally(() => {
        if (pending.length) scheduleIdle(warmNext);
      });
    };
    if (pending.length) scheduleIdle(warmNext);
  } catch {
    renderFallbackScene(activeSceneId);
  }
}

function renderRoomSidebar() {
  const list = document.getElementById('tourRoomList');
  if (!list) return;

  list.innerHTML = TOUR_SCENES.map(
    (s, idx) => `
      <li>
        <button type="button" class="tour-room-btn" data-tour-room="${s.id}" aria-current="${s.id === activeSceneId}">
          <img src="${s.fallbackImage}" alt="" class="tour-room-btn__thumb" width="48" height="36" loading="lazy">
          <span class="tour-room-btn__meta">
            <span class="tour-room-btn__title">${String(idx + 1).padStart(2, '0')}. ${s.name}</span>
            <span class="tour-room-btn__cat">${s.category}</span>
          </span>
          <span class="tour-room-btn__state" aria-hidden="true"><i class="bi bi-check-lg"></i></span>
        </button>
      </li>`
  ).join('');

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tour-room]');
    if (btn) selectScene(btn.dataset.tourRoom);
  });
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
        `<line class="fp-link" x1="${s.floor.x}" y1="${s.floor.y}" x2="${target.floor.x}" y2="${target.floor.y}" />`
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
    <svg class="tour-floorplan-svg" viewBox="0 0 340 250" role="img" aria-label="Samsun TEKMER 8 mekanlı kat planı">
      <defs>
        <pattern id="fpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(108,214,255,0.08)" stroke-width="0.8"/>
        </pattern>
        <radialGradient id="tourFovGrad" cx="50%" cy="100%" r="100%">
          <stop offset="0%" stop-color="#29bdf5" stop-opacity="0.58"/>
          <stop offset="100%" stop-color="#29bdf5" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="340" height="250" fill="url(#fpGrid)" />
      <path class="fp-shell" d="M 32 72 L 135 28 L 235 28 L 310 66 L 310 190 L 222 234 L 118 234 L 32 198 Z" />
      <text class="fp-zone" x="48" y="54">BATI</text>
      <text class="fp-zone" x="252" y="54">DOĞU</text>
      <text class="fp-zone" x="148" y="20">AR-GE &amp; MEDYA</text>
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

function renderFilmstrip() {
  const strip = document.getElementById('tourFilmstrip');
  if (!strip) return;

  strip.innerHTML = TOUR_SCENES.map(
    (s, idx) => `
      <button type="button" class="tour-film-card" data-tour-room="${s.id}" aria-current="${s.id === activeSceneId}">
        <span class="tour-film-card__media">
          <img src="${s.fallbackImage}" alt="" width="160" height="100" loading="${idx < 4 ? 'eager' : 'lazy'}" decoding="async">
          <span class="tour-film-card__num">${String(idx + 1).padStart(2, '0')}</span>
        </span>
        <span class="tour-film-card__name">${s.name}</span>
      </button>`
  ).join('');

  strip.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tour-room]');
    if (btn) selectScene(btn.dataset.tourRoom);
  });
}

function renderDockDots() {
  const wrap = document.getElementById('tourDots');
  if (!wrap) return;
  wrap.innerHTML = TOUR_SCENES.map(
    (s, idx) =>
      `<button type="button" class="tour-dock-dot" data-tour-room="${s.id}" aria-label="${idx + 1}. ${s.name}" title="${s.name}" aria-current="${s.id === activeSceneId}"></button>`
  ).join('');
  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tour-room]');
    if (btn) selectScene(btn.dataset.tourRoom);
  });
}

function bindControls() {
  document.getElementById('tourPrevBtn')?.addEventListener('click', () => stepScene(-1));
  document.getElementById('tourNextBtn')?.addEventListener('click', () => stepScene(1));
  document.getElementById('tourAutoOrbitBtn')?.addEventListener('click', () => toggleAutoOrbit());
  document.getElementById('tourGuidedBtn')?.addEventListener('click', () => toggleGuidedTour());

  document.getElementById('tourResetViewBtn')?.addEventListener('click', () => {
    const scene = TOUR_SCENES.find((s) => s.id === activeSceneId);
    viewerInstance?.animate({
      yaw: scene?.defaultYaw || '0deg',
      pitch: scene?.defaultPitch || '0deg',
      zoom: 45,
      speed: prefersReducedMotion() ? 0 : '4rpm'
    });
  });

  document.getElementById('tourShareBtn')?.addEventListener('click', async () => {
    const COPIED = {
      tr: 'Mekân bağlantısı kopyalandı',
      en: 'Room link copied',
      de: 'Raum-Link kopiert',
      ar: 'تم نسخ رابط المساحة'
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

  document.querySelectorAll('[data-tour-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.tourTab;
      document.querySelectorAll('[data-tour-tab]').forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      const listPanel = document.getElementById('tourListPanel');
      const fpPanel = document.getElementById('tourFloorplanPanel');
      if (listPanel) listPanel.hidden = mode !== 'list';
      if (fpPanel) fpPanel.hidden = mode !== 'floorplan';
      if (mode === 'floorplan') updateCompassAndRadar();
    });
  });

  document.addEventListener('keydown', (e) => {
    const ae = document.activeElement;
    if (ae && (['INPUT', 'TEXTAREA', 'SELECT'].includes(ae.tagName) || ae.isContentEditable)) return;
    if (e.key === '[') stepScene(-1);
    else if (e.key === ']') stepScene(1);
    else if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey) toggleFullscreen();
    else if (e.key === ' ' && ae?.closest('.tour-stage-wrap')) {
      e.preventDefault();
      toggleAutoOrbit();
    }
  });
}

function toggleFullscreen() {
  const stage = document.querySelector('.tour-stage-wrap');
  if (!stage) return;
  if (document.fullscreenElement) document.exitFullscreen?.();
  else stage.requestFullscreen?.().catch(() => {});
}

function toggleAutoOrbit(force) {
  if (prefersReducedMotion()) return;
  autoOrbitActive = typeof force === 'boolean' ? force : !autoOrbitActive;
  document.getElementById('tourAutoOrbitBtn')?.setAttribute('aria-pressed', String(autoOrbitActive));
  if (autoOrbitActive) {
    lastOrbitTs = performance.now();
    const tick = (now) => {
      if (!autoOrbitActive || !viewerInstance) {
        orbitRaf = 0;
        return;
      }
      const dt = Math.min(64, now - lastOrbitTs);
      lastOrbitTs = now;
      const pos = viewerInstance.getPosition();
      viewerInstance.rotate({ yaw: pos.yaw + dt * 0.00018, pitch: pos.pitch });
      orbitRaf = requestAnimationFrame(tick);
    };
    orbitRaf = requestAnimationFrame(tick);
  } else if (orbitRaf) {
    cancelAnimationFrame(orbitRaf);
    orbitRaf = 0;
  }
}

function toggleGuidedTour() {
  guidedTourActive = !guidedTourActive;
  const btn = document.getElementById('tourGuidedBtn');
  if (btn) {
    btn.setAttribute('aria-pressed', String(guidedTourActive));
    btn.innerHTML = guidedTourActive
      ? '<i class="bi bi-pause-circle-fill" aria-hidden="true"></i><span>Turu Durdur</span>'
      : '<i class="bi bi-play-circle-fill" aria-hidden="true"></i><span>Rehberli Tur</span>';
  }
  clearTimeout(guidedTimer);
  if (guidedTourActive) {
    toggleAutoOrbit(true);
    const advance = () => {
      if (!guidedTourActive) return;
      stepScene(1, true);
      guidedTimer = setTimeout(advance, 6500);
    };
    guidedTimer = setTimeout(advance, 6500);
  } else {
    toggleAutoOrbit(false);
  }
}

function stopAutomation() {
  clearTimeout(guidedTimer);
  guidedTourActive = false;
  const btn = document.getElementById('tourGuidedBtn');
  if (btn) {
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = '<i class="bi bi-play-circle-fill" aria-hidden="true"></i><span>Rehberli Tur</span>';
  }
  toggleAutoOrbit(false);
}

function stepScene(delta, keepGuided = false) {
  const idx = TOUR_SCENES.findIndex((s) => s.id === activeSceneId);
  const nextIdx = (idx + delta + TOUR_SCENES.length) % TOUR_SCENES.length;
  selectScene(TOUR_SCENES[nextIdx].id, keepGuided);
}

function selectScene(sceneId, keepGuided = false) {
  const scene = TOUR_SCENES.find((s) => s.id === sceneId);
  if (!scene) return;
  if (!keepGuided && guidedTourActive) stopAutomation();
  activeSceneId = sceneId;
  visitedScenes.add(sceneId);
  syncAllUI(sceneId);

  if (virtualTourPlugin) {
    virtualTourPlugin.setCurrentNode(sceneId).catch(() => renderFallbackScene(sceneId));
  } else {
    renderFallbackScene(sceneId);
    announceSceneChange(scene.name);
  }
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
  });

  const strip = document.getElementById('tourFilmstrip');
  const activeFilm = strip?.querySelector(`[data-tour-room="${sceneId}"]`);
  if (strip && activeFilm) {
    const targetLeft = Math.max(0, activeFilm.offsetLeft - (strip.clientWidth - activeFilm.clientWidth) / 2);
    strip.scrollTo({ left: targetLeft, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  const stepEl = document.getElementById('tourRoomStepLabel');
  const hudName = document.getElementById('tourRoomHudName');
  const visitedBadge = document.getElementById('tourVisitedCount');
  const visitedBar = document.getElementById('tourVisitedBar');
  if (stepEl) stepEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(TOUR_SCENES.length).padStart(2, '0')}`;
  if (hudName) hudName.textContent = scene.name;
  if (visitedBadge) visitedBadge.textContent = `${visitedScenes.size} / ${TOUR_SCENES.length} Keşfedildi`;
  if (visitedBar) visitedBar.value = visitedScenes.size;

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
          <button type="button" class="tour-hotspot-chip" data-focus-marker="${scene.id}-${m.id}" data-yaw="${m.position.yaw}" data-pitch="${m.position.pitch}">
            <i class="bi bi-geo-alt-fill" aria-hidden="true"></i>
            <span>${m.tooltip}</span>
          </button>`
      )
      .join('');

    hotspotsWrap.querySelectorAll('[data-focus-marker]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (autoOrbitActive || guidedTourActive) stopAutomation();
        viewerInstance?.animate({
          yaw: btn.dataset.yaw,
          pitch: btn.dataset.pitch,
          speed: prefersReducedMotion() ? 0 : '3rpm'
        });
        try {
          markersPlugin?.gotoMarker(btn.dataset.focusMarker, prefersReducedMotion() ? 0 : 600);
        } catch {

        }
      });
    });
  }

  updateCompassAndRadar();
}

function updateCompassAndRadar() {
  const deg = Math.round((((currentYawRad * 180) / Math.PI) % 360 + 360) % 360);
  const dirs = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
  const cardinal = dirs[Math.round(deg / 45) % 8];
  const compassEl = document.getElementById('tourCompassText');
  if (compassEl) compassEl.textContent = `${cardinal} • ${deg}°`;

  const fovGroup = document.getElementById('tourFovGroup');
  const scene = TOUR_SCENES.find((s) => s.id === activeSceneId);
  if (fovGroup && scene?.floor) {
    fovGroup.setAttribute('transform', `translate(${scene.floor.x}, ${scene.floor.y}) rotate(${deg})`);
  }
}

function renderFallbackScene(sceneId) {
  const container = document.getElementById('tekmerTourViewer');
  const scene = TOUR_SCENES.find((s) => s.id === sceneId) || TOUR_SCENES[0];
  if (!container || !scene) return;

  container.innerHTML = `
    <div class="tour-fallback">
      <img src="${scene.fallbackImage}" alt="${scene.name}" class="tour-fallback__img">
      <div class="tour-fallback__body">
        <span class="badge rounded-pill text-bg-info text-white mb-2 px-3 py-2">${scene.category} • ${scene.capacity}</span>
        <h3 class="h4 text-white mb-2">${scene.name}</h3>
        <p class="small text-white-50 mb-0">${scene.description}</p>
      </div>
    </div>`;
}

function announceSceneChange(sceneName) {
  announceA11y(`360 derece sanal turda ${sceneName} alanına geçildi.`, 'tourLiveAnnouncer');
}
