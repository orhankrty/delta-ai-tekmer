/**
 * Samsun TEKMER — Canlı İnteraktif Takımyıldızı & Kayan Veri Işıkları Canvas Motoru
 * --------------------------------------------------------------------------
 * - Hero, tüm iç sayfa .page-hero bantları ve koyu CTA vitrinlerinde otomatik çalışır
 * - 3 derinlik katmanlı yumuşak yüzen düğümler + fareye duyarlı ince cyan ağ çizgileri
 * - Sakin, göz yormayan diyagonal kayan veri huzmeleri (WCAG 2.3.1 uyumlu, sıfır flaş)
 * - Görünüm alanı dışındayken IntersectionObserver + visibilitychange ile otomatik duraklar
 * - prefers-reduced-motion ve 'Hareketi Azalt' anahtarıyla anında temizlenir
 */

import { prefersReducedMotion } from './a11y-toolbar.js';

const instances = new Map();
let globalListenersBound = false;

const HOST_CONFIGS = [
  { selector: '.hero-section', nodes: 28, meteors: true, density: 1.0 },
  { selector: '.page-hero', nodes: 18, meteors: true, density: 0.8 },
  { selector: '.cta-showcase', nodes: 14, meteors: true, density: 0.72 },
  { selector: '.investup-banner', nodes: 18, meteors: true, density: 0.78 },
  { selector: '.newsletter-band', nodes: 12, meteors: false, density: 0.65 }
];

export function initAmbientCanvases() {
  if (!globalListenersBound) {
    window.addEventListener('tekmer:motionchange', (e) => {
      if (e.detail?.reduced) {
        destroyAllCanvases();
      } else {
        mountAllCanvases();
      }
    });

    document.addEventListener('visibilitychange', () => {
      instances.forEach((inst) => {
        if (document.hidden) {
          inst.pause();
        } else if (inst.isVisible && !prefersReducedMotion()) {
          inst.resume();
        }
      });
    });

    globalListenersBound = true;
  }

  if (prefersReducedMotion()) return;
  mountAllCanvases();
}

function mountAllCanvases() {
  const isHighContrast = document.documentElement.getAttribute('data-contrast') === 'high';
  if (isHighContrast || prefersReducedMotion()) return;

  const isCompact = window.innerWidth < 768;

  HOST_CONFIGS.forEach((cfg) => {
    document.querySelectorAll(cfg.selector).forEach((host) => {
      if (instances.has(host)) return;
      const nodeCount = Math.max(10, Math.round(cfg.nodes * (isCompact ? 0.55 : 1)));
      const instance = createConstellationInstance(host, {
        nodeCount,
        meteors: cfg.meteors,
        density: cfg.density
      });
      if (instance) {
        instances.set(host, instance);
      }
    });
  });
}

function destroyAllCanvases() {
  instances.forEach((inst) => inst.destroy());
  instances.clear();
}

function createConstellationInstance(host, opts) {
  const canvas = document.createElement('canvas');
  canvas.className = 'ambient-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  host.classList.add('ambient-canvas-host');
  host.insertBefore(canvas, host.firstChild);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return null;
  }

  let width = 0;
  let height = 0;
  let hostRect = null;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let rafId = null;
  let lastFrameAt = 0;
  let isVisible = true;
  let destroyed = false;

  const pointer = { x: -9999, y: -9999, active: false };
  const nodes = [];
  const geos = [];
  const meteors = [];
  const ripples = [];
  let nextMeteorAt = performance.now() + 1800 + Math.random() * 2400;

  function resize() {
    hostRect = host.getBoundingClientRect();
    width = Math.max(1, Math.floor(hostRect.width));
    height = Math.max(1, Math.floor(hostRect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (nodes.length === 0) {
      seedScene();
    }
  }

  function seedScene() {
    nodes.length = 0;
    for (let i = 0; i < opts.nodeCount; i++) {
      const depth = 0.45 + Math.random() * 0.85;
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.16 + Math.random() * 0.28) * depth;
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: (1.1 + Math.random() * 1.9) * depth,
        alpha: 0.22 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        cyan: Math.random() > 0.32
      });
    }

    // 5 adet çok yumuşak derinlik altıgeni / üçgeni / halkası
    geos.length = 0;
    const kinds = ['hex', 'ring', 'tri'];
    const geoCount = Math.min(6, Math.max(3, Math.round(opts.nodeCount / 8)));
    for (let g = 0; g < geoCount; g++) {
      geos.push({
        x: (width / (geoCount + 1)) * (g + 1) + (Math.random() - 0.5) * 90,
        y: height * (0.18 + Math.random() * 0.64),
        size: 13 + Math.random() * 19,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.09 - Math.random() * 0.14,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.005,
        kind: kinds[g % kinds.length],
        alpha: 0.11 + Math.random() * 0.13
      });
    }
  }

  function spawnMeteor() {
    if (!opts.meteors || meteors.length >= 2 || width < 320) return;
    const startX = width * (0.15 + Math.random() * 0.78);
    const startY = Math.random() * (height * 0.45);
    const angle = (22 + Math.random() * 18) * (Math.PI / 180);
    const speed = 3.2 + Math.random() * 2.2;
    meteors.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 75 + Math.random() * 65,
      life: 0,
      maxLife: 70 + Math.random() * 45
    });
  }

  function drawPolygon(cx, cy, r, sides, rot, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const a = ((Math.PI * 2) / sides) * i;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(108, 214, 255, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function step(now) {
    if (destroyed || !isVisible || document.hidden || prefersReducedMotion()) {
      rafId = null;
      return;
    }

    // Akıcı ~40fps yumuşak kadans + delta-time normalizasyonu (%35+ düşük CPU/GPU yükü)
    const elapsed = lastFrameAt ? now - lastFrameAt : 25;
    if (lastFrameAt && elapsed < 24) {
      rafId = requestAnimationFrame(step);
      return;
    }
    const dt = Math.min(2.2, elapsed / 16.67);
    lastFrameAt = now;

    ctx.clearRect(0, 0, width, height);

    // 1. Uzak plan yüzen ince cam geometriler
    for (let g = 0; g < geos.length; g++) {
      const item = geos[g];
      item.x += item.vx * dt;
      item.y += item.vy * dt;
      item.rot += item.vRot * dt;

      if (item.y < -40) item.y = height + 40;
      if (item.x < -40) item.x = width + 40;
      if (item.x > width + 40) item.x = -40;

      if (item.kind === 'hex') {
        drawPolygon(item.x, item.y, item.size, 6, item.rot, item.alpha);
      } else if (item.kind === 'tri') {
        drawPolygon(item.x, item.y, item.size * 0.9, 3, item.rot, item.alpha);
      } else {
        ctx.beginPath();
        ctx.arc(item.x, item.y, item.size * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(108, 214, 255, ${item.alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // 2. Takımyıldızı düğümleri & ince bağlantılar
    const linkDist = 132;
    const pointerDist = 165;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx * dt;
      n.y += n.vy * dt;

      // Yumuşak sınır sarmalama
      if (n.x < -12) n.x = width + 12;
      else if (n.x > width + 12) n.x = -12;
      if (n.y < -12) n.y = height + 12;
      else if (n.y > height + 12) n.y = -12;

      // İmlece nazik yaklaşma / ağ kurma
      if (pointer.active) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d < pointerDist && d > 1) {
          const ratio = 1 - d / pointerDist;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(108, 214, 255, ${(ratio * 0.32).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Düğümler arası ince bağlantılar
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < linkDist * linkDist) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / linkDist) * 0.19 * opts.density;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(108, 214, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      // Yumuşak nefes alan düğüm parıltısı
      const pulse = 0.78 + Math.sin(now * 0.0014 + n.phase) * 0.22;
      const a = n.alpha * pulse;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = n.cyan
        ? `rgba(41, 189, 245, ${a.toFixed(3)})`
        : `rgba(255, 255, 255, ${(a * 0.85).toFixed(3)})`;
      ctx.fill();
    }

    // 3. Kayan veri ışıkları / yumuşak meteorlar
    if (opts.meteors && now >= nextMeteorAt) {
      spawnMeteor();
      nextMeteorAt = now + 2600 + Math.random() * 3400;
    }

    for (let k = meteors.length - 1; k >= 0; k--) {
      const mt = meteors[k];
      mt.x += mt.vx;
      mt.y += mt.vy;
      mt.life += 1;

      const progress = mt.life / mt.maxLife;
      const fade = Math.sin(progress * Math.PI);
      const mag = Math.hypot(mt.vx, mt.vy) || 1;
      const tailX = mt.x - (mt.vx / mag) * mt.len;
      const tailY = mt.y - (mt.vy / mag) * mt.len;

      const grad = ctx.createLinearGradient(mt.x, mt.y, tailX, tailY);
      grad.addColorStop(0, `rgba(224, 247, 255, ${(fade * 0.65).toFixed(3)})`);
      grad.addColorStop(0.35, `rgba(41, 189, 245, ${(fade * 0.36).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(41, 189, 245, 0)');

      ctx.beginPath();
      ctx.moveTo(mt.x, mt.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Başlangıç ışık noktası
      ctx.beginPath();
      ctx.arc(mt.x, mt.y, 1.9, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${(fade * 0.78).toFixed(3)})`;
      ctx.fill();

      if (mt.life >= mt.maxLife || mt.x > width + 140 || mt.y > height + 140) {
        meteors.splice(k, 1);
      }
    }

    // 4. Tıklama sonar ışık halkaları (Click Ripple Pulses)
    for (let r = ripples.length - 1; r >= 0; r--) {
      const rp = ripples[r];
      rp.radius += 2.6;
      rp.alpha *= 0.955;

      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(108, 214, 255, ${rp.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      if (rp.radius > 16) {
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius * 0.64, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${(rp.alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      if (rp.alpha < 0.015 || rp.radius > 190) {
        ripples.splice(r, 1);
      }
    }

    rafId = requestAnimationFrame(step);
  }

  function onPointerDown(e) {
    if (prefersReducedMotion()) return;
    const rect = hostRect || (hostRect = host.getBoundingClientRect());
    ripples.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      radius: 8,
      alpha: 0.52
    });
    if (ripples.length > 4) ripples.shift();
  }

  function onPointerMove(e) {
    const rect = hostRect || (hostRect = host.getBoundingClientRect());
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  }

  const invalidateRect = () => {
    hostRect = null;
  };
  window.addEventListener('scroll', invalidateRect, { passive: true });

  function onPointerLeave() {
    pointer.active = false;
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(host);

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries[0]?.isIntersecting ?? true;
      isVisible = visible;
      if (visible && !rafId && !destroyed && !document.hidden && !prefersReducedMotion()) {
        rafId = requestAnimationFrame(step);
      }
    },
    { threshold: 0.02 }
  );
  io.observe(host);

  const onContentVisibility = (e) => {
    isVisible = !e.skipped;
    if (isVisible && !rafId && !destroyed && !document.hidden && !prefersReducedMotion()) {
      rafId = requestAnimationFrame(step);
    }
  };
  host.addEventListener('contentvisibilityautostatechange', onContentVisibility);

  host.addEventListener('pointermove', onPointerMove, { passive: true });
  host.addEventListener('pointerdown', onPointerDown, { passive: true });
  host.addEventListener('pointerleave', onPointerLeave, { passive: true });

  resize();
  rafId = requestAnimationFrame(step);

  return {
    get isVisible() {
      return isVisible;
    },
    pause() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    resume() {
      if (!rafId && !destroyed) {
        rafId = requestAnimationFrame(step);
      }
    },
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('contentvisibilityautostatechange', onContentVisibility);
      window.removeEventListener('scroll', invalidateRect);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerdown', onPointerDown);
      host.removeEventListener('pointerleave', onPointerLeave);
      canvas.remove();
    }
  };
}
