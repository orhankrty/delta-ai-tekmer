/**
 * Samsun TEKMER — 360° Sanal Ofis Turu Motoru (Photo Sphere Viewer v5)
 * --------------------------------------------------------------------------
 * - Gerçek 360° çekim (`ready: true`) varsa doğrudan equirectangular görseli yükler
 * - Çekim bekleniyorsa (`ready: false`) 2048x1024 mimari 360° demo panoraması üretir
 * - VirtualTourPlugin ile odalar arası geçiş okları + MarkersPlugin ile bilgi noktaları
 * - WCAG 2.2 AA Erişilebilir Oda Rehberi + aria-live sahne anonsu + WebGL fallback
 */

import { TOUR_SCENES } from '../data/tour-scenes.js';
import { prefersReducedMotion } from './a11y-toolbar.js';

let viewerInstance = null;
let virtualTourPlugin = null;
let markersPlugin = null;
let activeSceneId = TOUR_SCENES[0]?.id || 'lobi';
const demoCache = new Map();

document.addEventListener('DOMContentLoaded', () => {
  renderRoomSidebar();
  updateSceneDetailPanel(activeSceneId);
  initPhotoSphereTour();
});

/**
 * 2:1 Equirectangular (1536x768) mimari 360° stüdyo önizleme panoraması üretir.
 * Açılışta yalnızca aktif sahne anında çizilir; diğer sahneler boşta (requestIdleCallback)
 * veya oda seçildiğinde tembel (lazy) üretilerek ana iş parçacığı kilitlenmez.
 */
function buildDemoEquirectangular(scene) {
  if (demoCache.has(scene.id)) return demoCache.get(scene.id);

  const width = 1536;
  const height = 768;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // 1) Tavan → Ufuk → Zemin mimari gradyan
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0.0, '#040b1d');
  grad.addColorStop(0.32, '#0c1c52');
  grad.addColorStop(0.49, '#0f3968');
  grad.addColorStop(0.51, '#092244');
  grad.addColorStop(0.75, '#071431');
  grad.addColorStop(1.0, '#030816');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // 2) Mimari perspektif / küre ızgarası
  ctx.strokeStyle = 'rgba(41, 189, 245, 0.16)';
  ctx.lineWidth = 1.5;
  for (let x = 0; x <= width; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 128; y < height; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // 3) Ufuk çizgisi & pusula işaretleri (K / D / G / B)
  ctx.strokeStyle = 'rgba(41, 189, 245, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();

  const compass = [
    { x: width * 0.5, label: '0° • KUZEY (ÖN GÖRÜNÜM)' },
    { x: width * 0.75, label: '90° • DOĞU' },
    { x: width * 0.0 + 180, label: '180° • GÜNEY' },
    { x: width * 0.25, label: '270° • BATI' }
  ];

  ctx.font = '600 18px Poppins, Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  compass.forEach((c) => {
    ctx.fillStyle = 'rgba(108, 214, 255, 0.85)';
    ctx.fillText(c.label, c.x, height / 2 + 26);
  });

  // 4) 3 yönde zarif mimari bilgi panoları (360° dönerken mekanı tanıtır, üst HUD ile çakışmaz)
  const panels = [width * 0.5, width * 0.25, width * 0.75];
  panels.forEach((cx, i) => {
    const pw = 420;
    const ph = 136;
    const px = cx - pw / 2;
    const py = height / 2 - 150;

    ctx.fillStyle = 'rgba(6, 16, 41, 0.82)';
    ctx.strokeStyle = 'rgba(41, 189, 245, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#29bdf5';
    ctx.font = '700 14px Poppins, Segoe UI, sans-serif';
    ctx.fillText(`SAMSUN TEKMER • 360° ÇEKİM ALANI (${i + 1}/3)`, cx, py + 36);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 24px Poppins, Segoe UI, sans-serif';
    ctx.fillText(scene.name, cx, py + 76);

    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '400 14px Poppins, Segoe UI, sans-serif';
    ctx.fillText(`${scene.capacity} • Sürükleyerek 360° inceleyin`, cx, py + 110);
  });

  const url = canvas.toDataURL('image/jpeg', 0.86);
  demoCache.set(scene.id, url);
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

    const buildNode = (scene) => ({
      id: scene.id,
      name: scene.name,
      panorama: scene.ready ? scene.panorama : buildDemoEquirectangular(scene),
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
      navbar: ['zoom', 'move', 'caption', 'fullscreen'],
      lang: {
        zoom: 'Yakınlaştır / Uzaklaştır',
        zoomOut: 'Uzaklaştır',
        zoomIn: 'Yakınlaştır',
        moveUp: 'Yukarı bak',
        moveDown: 'Aşağı bak',
        moveLeft: 'Sola dön',
        moveRight: 'Sağa dön',
        fullscreen: 'Tam ekran',
        loadError: '360° panorama yüklenemedi.'
      },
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

    virtualTourPlugin.setCurrentNode(activeSceneId);

    // Boşta kalan sürede diğer önizleme sahnelerini parça parça önbelleğe al
    const scheduleIdle = window.requestIdleCallback || ((fn) => setTimeout(fn, 220));
    const pendingScenes = TOUR_SCENES.filter((s) => !s.ready && s.id !== activeSceneId);
    const warmNext = () => {
      const next = pendingScenes.shift();
      if (!next) return;
      buildDemoEquirectangular(next);
      if (pendingScenes.length) scheduleIdle(warmNext);
    };
    if (pendingScenes.length) scheduleIdle(warmNext);

    virtualTourPlugin.addEventListener('node-changed', ({ node }) => {
      activeSceneId = node.id;
      syncActiveRoomUI(node.id);
      updateSceneDetailPanel(node.id);
      announceSceneChange(node.name);
    });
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
        <button
          type="button"
          class="tour-room-btn"
          data-tour-room="${s.id}"
          aria-current="${s.id === activeSceneId ? 'true' : 'false'}"
        >
          <div>
            <span>${idx + 1}. ${s.name}</span>
            <span class="tour-room-btn__cat">${s.category}</span>
          </div>
          <span class="badge rounded-pill ${s.ready ? 'text-bg-success' : 'text-bg-light border text-secondary'}">
            ${s.ready ? '360° Hazır' : 'Önizleme'}
          </span>
        </button>
      </li>
    `
  ).join('');

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tour-room]');
    if (!btn) return;
    selectScene(btn.dataset.tourRoom);
  });
}

function selectScene(sceneId) {
  const scene = TOUR_SCENES.find((s) => s.id === sceneId);
  if (!scene) return;
  activeSceneId = sceneId;
  syncActiveRoomUI(sceneId);
  updateSceneDetailPanel(sceneId);

  if (virtualTourPlugin) {
    virtualTourPlugin.setCurrentNode(sceneId).catch(() => renderFallbackScene(sceneId));
  } else {
    renderFallbackScene(sceneId);
    announceSceneChange(scene.name);
  }
}

function syncActiveRoomUI(sceneId) {
  document.querySelectorAll('[data-tour-room]').forEach((btn) => {
    btn.setAttribute('aria-current', String(btn.dataset.tourRoom === sceneId));
  });
}

function updateSceneDetailPanel(sceneId) {
  const scene = TOUR_SCENES.find((s) => s.id === sceneId);
  if (!scene) return;

  const titleEl = document.getElementById('tourActiveTitle');
  const capEl = document.getElementById('tourActiveCapacity');
  const descEl = document.getElementById('tourActiveDesc');
  const statusPill = document.getElementById('tourStatusPill');
  const hotspotsWrap = document.getElementById('tourHotspotsList');

  if (titleEl) titleEl.textContent = scene.name;
  if (capEl) capEl.textContent = scene.capacity;
  if (descEl) descEl.textContent = scene.description;

  if (statusPill) {
    statusPill.className = scene.ready ? 'tour-hud-pill' : 'tour-hud-pill tour-hud-pill--demo';
    statusPill.innerHTML = scene.ready
      ? '<i class="bi bi-check-circle-fill text-info" aria-hidden="true"></i><span>Gerçek 360° Çekim Aktif</span>'
      : '<i class="bi bi-camera-fill" aria-hidden="true"></i><span>360° Demo Modu • Çekiminiz İçin Hazır</span>';
  }

  if (hotspotsWrap) {
    hotspotsWrap.innerHTML = (scene.markers || [])
      .map(
        (m) => `
        <button type="button" class="tour-hotspot-chip" data-focus-marker="${scene.id}-${m.id}" data-yaw="${m.position.yaw}" data-pitch="${m.position.pitch}">
          <i class="bi bi-geo-alt-fill" aria-hidden="true"></i>
          <span>${m.tooltip}</span>
        </button>
      `
      )
      .join('');

    hotspotsWrap.querySelectorAll('[data-focus-marker]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (viewerInstance) {
          viewerInstance.animate({
            yaw: btn.dataset.yaw,
            pitch: btn.dataset.pitch,
            speed: prefersReducedMotion() ? 0 : '3rpm'
          });
        }
        if (markersPlugin) {
          try {
            markersPlugin.gotoMarker(btn.dataset.focusMarker, prefersReducedMotion() ? 0 : 600);
          } catch {
            // marker fokusu opsiyonel
          }
        }
      });
    });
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
    </div>
  `;
}

function announceSceneChange(sceneName) {
  const live = document.getElementById('tourLiveAnnouncer');
  if (!live) return;
  live.textContent = '';
  requestAnimationFrame(() => {
    live.textContent = `360 derece sanal turda ${sceneName} alanına geçildi.`;
  });
}
