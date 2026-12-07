import { prefersReducedMotion } from '../core/utils.js';
import { getCachedRect, registerFrameTask, unregisterFrameTask } from '../core/frame-bus.js';

const instances = new Map();
let globalListenersBound = false;
let instanceSeq = 0;
let spriteAtlas = null;

const HOST_CONFIGS = [
  { selector: '.hero-section', nodes: 32, meteors: true, density: 1.0 },
  { selector: '.page-hero', nodes: 22, meteors: true, density: 0.88 },
  { selector: '.section-dark', nodes: 20, meteors: true, density: 0.78 },
  { selector: '.cta-showcase', nodes: 18, meteors: true, density: 0.8 },
  { selector: '.ecosystem-banner', nodes: 22, meteors: true, density: 0.85 },
  { selector: '.tour-visit-panel', nodes: 14, meteors: false, density: 0.72 },
  { selector: '.newsletter-band', nodes: 16, meteors: false, density: 0.72 }
];

const BUCKET_STYLES = [
  'rgba(108, 214, 255, 0.08)',
  'rgba(108, 214, 255, 0.14)',
  'rgba(108, 214, 255, 0.22)',
  'rgba(108, 214, 255, 0.32)'
];

const DELTA_UNIT = [
  [0, -1],
  [0.866025, 0.5],
  [-0.866025, 0.5]
];

const HEX_UNIT = [
  [1, 0],
  [0.5, 0.866025],
  [-0.5, 0.866025],
  [-1, 0],
  [-0.5, -0.866025],
  [0.5, -0.866025]
];

function createRadialSprite(size, stops) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return c;
  const r = size * 0.5;
  const grad = g.createRadialGradient(r, r, 0, r, r, r);
  stops.forEach(([off, col]) => grad.addColorStop(off, col));
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

function getSpriteAtlas() {
  if (spriteAtlas) return spriteAtlas;
  spriteAtlas = {
    cyanNode: createRadialSprite(32, [
      [0, 'rgba(235, 251, 255, 1)'],
      [0.26, 'rgba(41, 189, 245, 0.95)'],
      [0.58, 'rgba(41, 189, 245, 0.24)'],
      [1, 'rgba(41, 189, 245, 0)']
    ]),
    whiteNode: createRadialSprite(32, [
      [0, 'rgba(255, 255, 255, 1)'],
      [0.28, 'rgba(214, 242, 255, 0.88)'],
      [0.6, 'rgba(108, 214, 255, 0.18)'],
      [1, 'rgba(108, 214, 255, 0)']
    ]),
    pulseSpark: createRadialSprite(40, [
      [0, 'rgba(255, 255, 255, 1)'],
      [0.22, 'rgba(186, 241, 255, 0.94)'],
      [0.55, 'rgba(41, 189, 245, 0.34)'],
      [1, 'rgba(41, 189, 245, 0)']
    ]),
    pointerOrb: createRadialSprite(160, [
      [0, 'rgba(41, 189, 245, 0.16)'],
      [0.45, 'rgba(41, 189, 245, 0.06)'],
      [1, 'rgba(41, 189, 245, 0)']
    ])
  };
  return spriteAtlas;
}

export function initAmbientCanvases() {
  if (!globalListenersBound) {
    window.addEventListener('tekmer:motionchange', (e) => {
      if (e.detail?.reduced) {
        destroyAllCanvases();
      } else {
        mountAllCanvases();
      }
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
      const nodeCount = Math.max(12, Math.round(cfg.nodes * (isCompact ? 0.6 : 1)));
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

  const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true }) || canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return null;
  }

  const atlas = getSpriteAtlas();
  const taskId = `ambient-canvas-${++instanceSeq}`;
  const linkDist = 148;
  const linkDistSq = linkDist * linkDist;
  const pointerDist = 185;
  const pointerDistSq = pointerDist * pointerDist;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let isVisible = true;
  let isRegistered = false;
  let destroyed = false;

  const pointer = { x: -9999, y: -9999, active: false };
  const nodes = [];
  const geos = [];
  const meteors = [];
  const ripples = [];
  const pulses = [];
  const buckets = [[], [], [], []];
  const pointerLinks = [];
  const grid = new Map();
  let nextMeteorAt = performance.now() + 1800 + Math.random() * 2400;
  let nextPulseAt = performance.now() + 850 + Math.random() * 1100;

  function syncTaskState() {
    const shouldRun = !destroyed && isVisible && !prefersReducedMotion() && width > 0 && height > 0;
    if (shouldRun && !isRegistered) {
      isRegistered = true;
      registerFrameTask(taskId, step);
    } else if (!shouldRun && isRegistered) {
      isRegistered = false;
      unregisterFrameTask(taskId);
    }
  }

  function resize() {
    const rect = host.getBoundingClientRect();
    const nextW = Math.max(1, Math.floor(rect.width));
    const nextH = Math.max(1, Math.floor(rect.height));
    const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (nextW === width && nextH === height && nextDpr === dpr) return;

    width = nextW;
    height = nextH;
    dpr = nextDpr;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (nodes.length === 0) {
      seedScene();
    }
    syncTaskState();
  }

  function seedScene() {
    nodes.length = 0;
    for (let i = 0; i < opts.nodeCount; i++) {
      const depth = 0.5 + Math.random() * 0.85;
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.17 + Math.random() * 0.28) * depth;
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: (8 + Math.random() * 11) * depth,
        alpha: 0.28 + Math.random() * 0.48,
        phase: Math.random() * Math.PI * 2,
        cyan: Math.random() > 0.3
      });
    }

    geos.length = 0;
    const kinds = ['delta', 'ring', 'delta', 'hex'];
    const geoCount = Math.min(7, Math.max(4, Math.round(opts.nodeCount / 5)));
    for (let g = 0; g < geoCount; g++) {
      geos.push({
        x: (width / (geoCount + 1)) * (g + 1) + (Math.random() - 0.5) * 90,
        y: height * (0.16 + Math.random() * 0.68),
        size: 14 + Math.random() * 22,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.08 - Math.random() * 0.14,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.0044,
        kind: kinds[g % kinds.length],
        alpha: 0.14 + Math.random() * 0.15
      });
    }
  }

  function drawDeltaPrism(cx, cy, r, rot, alpha) {
    const cos = Math.cos(rot);
    const sin = Math.sin(rot);
    const x0 = cx + (DELTA_UNIT[0][0] * cos - DELTA_UNIT[0][1] * sin) * r;
    const y0 = cy + (DELTA_UNIT[0][0] * sin + DELTA_UNIT[0][1] * cos) * r;
    const x1 = cx + (DELTA_UNIT[1][0] * cos - DELTA_UNIT[1][1] * sin) * r;
    const y1 = cy + (DELTA_UNIT[1][0] * sin + DELTA_UNIT[1][1] * cos) * r;
    const x2 = cx + (DELTA_UNIT[2][0] * cos - DELTA_UNIT[2][1] * sin) * r;
    const y2 = cy + (DELTA_UNIT[2][0] * sin + DELTA_UNIT[2][1] * cos) * r;

    ctx.globalAlpha = alpha * 0.24;
    ctx.fillStyle = '#29bdf5';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.closePath();
    ctx.fill();

    ctx.globalAlpha = Math.min(1, alpha * 1.15);
    ctx.strokeStyle = '#6cd6ff';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.globalAlpha = Math.min(1, alpha * 2.1);
    ctx.drawImage(atlas.whiteNode, x0 - 6, y0 - 6, 12, 12);
  }

  function drawHex(cx, cy, r, rot, alpha) {
    const cos = Math.cos(rot);
    const sin = Math.sin(rot);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#6cd6ff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const ux = HEX_UNIT[i][0];
      const uy = HEX_UNIT[i][1];
      const px = cx + (ux * cos - uy * sin) * r;
      const py = cy + (ux * sin + uy * cos) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }

  function spawnMeteor() {
    if (!opts.meteors || meteors.length >= 2 || width < 320) return;
    const startX = width * (0.14 + Math.random() * 0.76);
    const startY = Math.random() * (height * 0.45);
    const angle = (22 + Math.random() * 18) * (Math.PI / 180);
    const speed = 3.2 + Math.random() * 2.2;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;
    const mag = Math.hypot(vx, vy) || 1;
    meteors.push({
      x: startX,
      y: startY,
      vx,
      vy,
      dxNorm: vx / mag,
      dyNorm: vy / mag,
      len: 78 + Math.random() * 68,
      life: 0,
      maxLife: 72 + Math.random() * 44
    });
  }

  function step(now, dt) {
    if (destroyed || !isVisible || prefersReducedMotion()) {
      syncTaskState();
      return;
    }

    ctx.clearRect(0, 0, width, height);

    if (pointer.active) {
      ctx.globalAlpha = 0.85;
      ctx.drawImage(atlas.pointerOrb, pointer.x - 80, pointer.y - 80, 160, 160);
    }

    for (let g = 0; g < geos.length; g++) {
      const item = geos[g];
      item.x += item.vx * dt;
      item.y += item.vy * dt;
      item.rot += item.vRot * dt;

      if (item.y < -42) item.y = height + 42;
      if (item.x < -42) item.x = width + 42;
      if (item.x > width + 42) item.x = -42;

      if (item.kind === 'delta') {
        drawDeltaPrism(item.x, item.y, item.size, item.rot, item.alpha);
      } else if (item.kind === 'hex') {
        drawHex(item.x, item.y, item.size, item.rot, item.alpha);
      } else {
        ctx.globalAlpha = item.alpha;
        ctx.strokeStyle = '#6cd6ff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(item.x, item.y, item.size * 0.72, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    grid.clear();
    buckets[0].length = 0;
    buckets[1].length = 0;
    buckets[2].length = 0;
    buckets[3].length = 0;
    pointerLinks.length = 0;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx * dt;
      n.y += n.vy * dt;

      if (pointer.active) {
        const pdx = pointer.x - n.x;
        const pdy = pointer.y - n.y;
        const pdSq = pdx * pdx + pdy * pdy;
        if (pdSq < pointerDistSq && pdSq > 16) {
          const pd = Math.sqrt(pdSq);
          if (pd > 24) {
            n.x += (pdx / pd) * 0.15 * dt;
            n.y += (pdy / pd) * 0.15 * dt;
          }
          pointerLinks.push(n.x, n.y);
        }
      }

      if (n.x < -12) n.x = width + 12;
      else if (n.x > width + 12) n.x = -12;
      if (n.y < -12) n.y = height + 12;
      else if (n.y > height + 12) n.y = -12;

      const cx = Math.floor(n.x / linkDist);
      const cy = Math.floor(n.y / linkDist);
      const key = (cx << 12) ^ cy;
      let cell = grid.get(key);
      if (!cell) {
        cell = [];
        grid.set(key, cell);
      }
      cell.push(i);
    }

    let pulseCandidate = null;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const cx = Math.floor(n.x / linkDist);
      const cy = Math.floor(n.y / linkDist);

      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          const cell = grid.get(((cx + ox) << 12) ^ (cy + oy));
          if (!cell) continue;
          for (let c = 0; c < cell.length; c++) {
            const j = cell[c];
            if (j <= i) continue;
            const m = nodes[j];
            const dx = n.x - m.x;
            const dy = n.y - m.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < linkDistSq) {
              const ratio = 1 - Math.sqrt(distSq) / linkDist;
              const bIdx = Math.min(3, Math.floor(ratio * 4 * opts.density));
              buckets[bIdx].push(n.x, n.y, m.x, m.y);
              if (!pulseCandidate && distSq > 2304 && pulses.length < 6 && now >= nextPulseAt) {
                pulseCandidate = [n, m];
              }
            }
          }
        }
      }
    }

    ctx.globalAlpha = 1;
    ctx.lineWidth = 0.9;
    for (let b = 0; b < 4; b++) {
      const segs = buckets[b];
      if (segs.length === 0) continue;
      ctx.strokeStyle = BUCKET_STYLES[b];
      ctx.beginPath();
      for (let s = 0; s < segs.length; s += 4) {
        ctx.moveTo(segs[s], segs[s + 1]);
        ctx.lineTo(segs[s + 2], segs[s + 3]);
      }
      ctx.stroke();
    }

    if (pointer.active && pointerLinks.length > 0) {
      ctx.strokeStyle = 'rgba(108, 214, 255, 0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let p = 0; p < pointerLinks.length; p += 2) {
        ctx.moveTo(pointerLinks[p], pointerLinks[p + 1]);
        ctx.lineTo(pointer.x, pointer.y);
      }
      ctx.stroke();
    }

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const pulse = 0.78 + Math.sin(now * 0.0014 + n.phase) * 0.22;
      const half = n.size * 0.5;
      ctx.globalAlpha = Math.min(1, n.alpha * pulse * 1.15);
      ctx.drawImage(n.cyan ? atlas.cyanNode : atlas.whiteNode, n.x - half, n.y - half, n.size, n.size);
    }

    if (pulseCandidate) {
      pulses.push({ a: pulseCandidate[0], b: pulseCandidate[1], t: 0, speed: 0.018 + Math.random() * 0.014 });
      nextPulseAt = now + 720 + Math.random() * 1050;
    }

    for (let p = pulses.length - 1; p >= 0; p--) {
      const sp = pulses[p];
      sp.t += sp.speed * dt;
      if (sp.t >= 1) {
        pulses.splice(p, 1);
        continue;
      }
      const px = sp.a.x + (sp.b.x - sp.a.x) * sp.t;
      const py = sp.a.y + (sp.b.y - sp.a.y) * sp.t;
      ctx.globalAlpha = Math.sin(sp.t * Math.PI) * 0.95;
      ctx.drawImage(atlas.pulseSpark, px - 10, py - 10, 20, 20);
    }

    if (opts.meteors && now >= nextMeteorAt) {
      spawnMeteor();
      nextMeteorAt = now + 2400 + Math.random() * 3200;
    }

    for (let k = meteors.length - 1; k >= 0; k--) {
      const mt = meteors[k];
      mt.x += mt.vx * dt;
      mt.y += mt.vy * dt;
      mt.life += dt;

      const progress = Math.min(1, mt.life / mt.maxLife);
      const fade = Math.sin(progress * Math.PI);
      const tailX = mt.x - mt.dxNorm * mt.len;
      const tailY = mt.y - mt.dyNorm * mt.len;
      const midX = mt.x - mt.dxNorm * mt.len * 0.42;
      const midY = mt.y - mt.dyNorm * mt.len * 0.42;

      ctx.lineCap = 'round';
      ctx.globalAlpha = fade * 0.24;
      ctx.strokeStyle = '#29bdf5';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      ctx.globalAlpha = fade * 0.72;
      ctx.strokeStyle = '#dff7ff';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(mt.x, mt.y);
      ctx.lineTo(midX, midY);
      ctx.stroke();

      ctx.globalAlpha = fade * 0.92;
      ctx.drawImage(atlas.pulseSpark, mt.x - 8, mt.y - 8, 16, 16);

      if (mt.life >= mt.maxLife || mt.x > width + 140 || mt.y > height + 140) {
        meteors.splice(k, 1);
      }
    }

    for (let r = ripples.length - 1; r >= 0; r--) {
      const rp = ripples[r];
      rp.radius += 2.6 * dt;
      rp.alpha *= Math.pow(0.955, dt);

      ctx.globalAlpha = rp.alpha;
      ctx.strokeStyle = '#6cd6ff';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
      ctx.stroke();

      if (rp.radius > 16) {
        ctx.globalAlpha = rp.alpha * 0.55;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius * 0.64, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (rp.alpha < 0.015 || rp.radius > 195) {
        ripples.splice(r, 1);
      }
    }

    ctx.globalAlpha = 1;
  }

  function onPointerDown(e) {
    if (prefersReducedMotion()) return;
    const rect = getCachedRect(host);
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ripples.push({ x, y, radius: 8, alpha: 0.56 });
    if (ripples.length > 5) ripples.shift();

    const origin = { x, y };
    let sent = 0;
    for (let i = 0; i < nodes.length && sent < 3; i++) {
      const n = nodes[i];
      const dx = n.x - x;
      const dy = n.y - y;
      if (dx * dx + dy * dy < pointerDistSq && pulses.length < 10) {
        pulses.push({ a: origin, b: n, t: 0, speed: 0.032 + Math.random() * 0.014 });
        sent++;
      }
    }
  }

  function onPointerMove(e) {
    const rect = getCachedRect(host);
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  }

  function onPointerLeave() {
    pointer.active = false;
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(host);

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      syncTaskState();
    },
    { threshold: 0.02 }
  );
  io.observe(host);

  const onContentVisibility = (e) => {
    isVisible = !e.skipped;
    syncTaskState();
  };
  host.addEventListener('contentvisibilityautostatechange', onContentVisibility);

  host.addEventListener('pointermove', onPointerMove, { passive: true });
  host.addEventListener('pointerdown', onPointerDown, { passive: true });
  host.addEventListener('pointerleave', onPointerLeave, { passive: true });

  resize();

  return {
    get isVisible() {
      return isVisible;
    },
    destroy() {
      destroyed = true;
      isRegistered = false;
      unregisterFrameTask(taskId);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('contentvisibilityautostatechange', onContentVisibility);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerdown', onPointerDown);
      host.removeEventListener('pointerleave', onPointerLeave);
      canvas.remove();
    }
  };
}
