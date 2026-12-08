import fs from 'node:fs';
import path from 'node:path';

const SAMPLE_RATE = 48000;
const DURATION = 60.0;
const TOTAL_SAMPLES = Math.floor(SAMPLE_RATE * DURATION);

const left = new Float32Array(TOTAL_SAMPLES);
const right = new Float32Array(TOTAL_SAMPLES);

const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

const CHORDS = [
  { start: 0.0, end: 7.0, bass: 38, notes: [50, 57, 60, 64, 69], arp: [62, 65, 69, 72, 76] },
  { start: 7.0, end: 11.0, bass: 46, notes: [53, 58, 62, 65, 69], arp: [65, 69, 70, 74, 77] },
  { start: 11.0, end: 15.0, bass: 48, notes: [55, 60, 64, 67, 74], arp: [67, 72, 74, 76, 79] },
  { start: 15.0, end: 19.0, bass: 41, notes: [53, 57, 60, 64, 67], arp: [65, 69, 72, 76, 79] },
  { start: 19.0, end: 23.0, bass: 45, notes: [52, 57, 60, 64, 67], arp: [64, 67, 72, 76, 79] },
  { start: 23.0, end: 27.0, bass: 38, notes: [50, 57, 60, 64, 69], arp: [62, 65, 69, 72, 76] },
  { start: 27.0, end: 31.0, bass: 46, notes: [53, 58, 62, 65, 69], arp: [65, 69, 70, 74, 77] },
  { start: 31.0, end: 35.0, bass: 43, notes: [55, 58, 62, 65, 69], arp: [62, 65, 67, 70, 74] },
  { start: 35.0, end: 39.0, bass: 48, notes: [55, 60, 62, 65, 69], arp: [65, 67, 72, 74, 77] },
  { start: 39.0, end: 43.0, bass: 41, notes: [53, 57, 60, 64, 69], arp: [65, 69, 72, 76, 81] },
  { start: 43.0, end: 46.5, bass: 40, notes: [52, 55, 60, 64, 67], arp: [64, 67, 72, 76, 79] },
  { start: 46.5, end: 50.5, bass: 38, notes: [50, 57, 60, 64, 69], arp: [62, 65, 69, 72, 76] },
  { start: 50.5, end: 54.0, bass: 46, notes: [53, 58, 62, 65, 69], arp: [65, 69, 70, 74, 77] },
  { start: 54.0, end: 60.0, bass: 41, notes: [53, 57, 60, 64, 69], arp: [65, 69, 72, 76, 81] }
];

const addPadVoice = (tStart, tEnd, midi, amp, pan) => {
  const hz = midiToHz(midi);
  const fade = 1.15;
  const s0 = Math.max(0, Math.floor((tStart - 0.45) * SAMPLE_RATE));
  const s1 = Math.min(TOTAL_SAMPLES, Math.floor((tEnd + 0.75) * SAMPLE_RATE));
  const len = s1 - s0;
  const gL = amp * Math.cos(((pan + 1) * Math.PI) / 4);
  const gR = amp * Math.sin(((pan + 1) * Math.PI) / 4);
  const p1 = (midi * 1.37) % (Math.PI * 2);
  const p2 = (midi * 2.19) % (Math.PI * 2);

  for (let i = 0; i < len; i++) {
    const idx = s0 + i;
    const t = idx / SAMPLE_RATE;
    const localIn = Math.min(1, i / (fade * SAMPLE_RATE));
    const localOut = Math.min(1, (len - 1 - i) / (fade * SAMPLE_RATE));
    const env = Math.sin(localIn * Math.PI * 0.5) * Math.sin(localOut * Math.PI * 0.5);
    const lfo = 0.88 + 0.12 * Math.sin(2 * Math.PI * 0.16 * t + p1);
    const wave =
      0.66 * Math.sin(2 * Math.PI * hz * t + p1) +
      0.22 * Math.sin(2 * Math.PI * (hz * 1.0028) * t + p2) +
      0.12 * Math.sin(2 * Math.PI * (hz * 2.0) * t + p1) * (0.5 + 0.5 * lfo);
    const v = wave * env * lfo;
    left[idx] += v * gL;
    right[idx] += v * gR;
  }
};

const addSubBass = (tStart, tEnd, midi, amp) => {
  const hz = midiToHz(midi);
  const s0 = Math.max(0, Math.floor(tStart * SAMPLE_RATE));
  const s1 = Math.min(TOTAL_SAMPLES, Math.floor((tEnd + 0.35) * SAMPLE_RATE));
  const len = s1 - s0;
  for (let i = 0; i < len; i++) {
    const idx = s0 + i;
    const t = idx / SAMPLE_RATE;
    const atk = Math.min(1, i / (0.35 * SAMPLE_RATE));
    const rel = Math.min(1, (len - 1 - i) / (0.55 * SAMPLE_RATE));
    const pulse = 0.78 + 0.22 * Math.sin(2 * Math.PI * (100 / 60 / 2) * t);
    const w = 0.85 * Math.sin(2 * Math.PI * hz * t) + 0.15 * Math.sin(2 * Math.PI * hz * 2 * t);
    const v = w * atk * rel * pulse * amp;
    left[idx] += v;
    right[idx] += v;
  }
};

const addPluck = (timeSec, midi, amp, pan, decaySec = 0.95) => {
  const hz = midiToHz(midi);
  const s0 = Math.floor(timeSec * SAMPLE_RATE);
  const dur = Math.floor(decaySec * SAMPLE_RATE);
  const gL = amp * Math.cos(((pan + 1) * Math.PI) / 4);
  const gR = amp * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < dur; i++) {
    const idx = s0 + i;
    if (idx < 0 || idx >= TOTAL_SAMPLES) continue;
    const lt = i / SAMPLE_RATE;
    const atk = Math.min(1, lt / 0.012);
    const dec = Math.exp(-lt * (4.2 / decaySec));
    const h2 = Math.exp(-lt * (10.5 / decaySec));
    const w =
      0.72 * Math.sin(2 * Math.PI * hz * lt) +
      0.21 * Math.sin(2 * Math.PI * hz * 2 * lt) * h2 +
      0.07 * Math.sin(2 * Math.PI * hz * 3 * lt) * h2;
    const v = w * atk * dec;
    left[idx] += v * gL;
    right[idx] += v * gR;
  }
};

const addSoftBeat = (timeSec, amp) => {
  const s0 = Math.floor(timeSec * SAMPLE_RATE);
  const dur = Math.floor(0.24 * SAMPLE_RATE);
  for (let i = 0; i < dur; i++) {
    const idx = s0 + i;
    if (idx < 0 || idx >= TOTAL_SAMPLES) continue;
    const lt = i / SAMPLE_RATE;
    const f = 54 + 62 * Math.exp(-lt * 26);
    const env = Math.min(1, lt / 0.006) * Math.exp(-lt * 16);
    const v = Math.sin(2 * Math.PI * f * lt) * env * amp;
    left[idx] += v;
    right[idx] += v;
  }
};

let rng = 133791;
const rand = () => {
  rng = (rng * 1664525 + 1013904223) >>> 0;
  return (rng / 4294967296) * 2 - 1;
};

const addSwell = (centerSec, amp = 0.055) => {
  const s0 = Math.floor((centerSec - 0.65) * SAMPLE_RATE);
  const dur = Math.floor(1.15 * SAMPLE_RATE);
  let lp1 = 0;
  let lp2 = 0;
  for (let i = 0; i < dur; i++) {
    const idx = s0 + i;
    if (idx < 0 || idx >= TOTAL_SAMPLES) continue;
    const u = i / dur;
    const env = Math.pow(Math.sin(Math.PI * u), 2.1);
    const cutoff = 0.015 + 0.065 * Math.sin(Math.PI * u);
    const n = rand();
    lp1 += cutoff * (n - lp1);
    lp2 += cutoff * (lp1 - lp2);
    const band = (lp1 - lp2) * 3.4 * env * amp;
    const pan = -0.35 + 0.7 * u;
    left[idx] += band * (0.7 - 0.3 * pan);
    right[idx] += band * (0.7 + 0.3 * pan);
  }
};

for (const ch of CHORDS) {
  const lift = ch.start >= 39.0 && ch.start < 54.0 ? 1.18 : 1.0;
  const bassAmp = ch.start >= 54.0 ? 0.14 : 0.19 * lift;
  addSubBass(ch.start, ch.end, ch.bass, bassAmp);
  ch.notes.forEach((m, i) => {
    const pan = -0.55 + (i / Math.max(1, ch.notes.length - 1)) * 1.1;
    addPadVoice(ch.start, ch.end, m, 0.068 * lift, pan);
  });
}

const stepSec = 0.3;
const pattern = [0, 2, 1, 3, 2, 4, 3, 1];
for (let step = 0; step * stepSec < 56.4; step++) {
  const t = step * stepSec;
  if (t < 3.6) continue;
  const ch = CHORDS.find((c) => t >= c.start && t < c.end) || CHORDS[CHORDS.length - 1];
  const note = ch.arp[pattern[step % pattern.length] % ch.arp.length];
  const vel = t >= 39.0 && t < 54.0 ? 0.072 : t >= 54.0 ? 0.042 : 0.058;
  const accent = step % 4 === 0 ? 1.18 : 0.84;
  const pan = ((step % 4) - 1.5) * 0.28;
  addPluck(t, note, vel * accent, pan, t >= 54.0 ? 1.8 : 0.92);
}

for (let beat = 0; beat * 0.6 < 53.6; beat++) {
  const t = beat * 0.6;
  if (t < 7.0) continue;
  const isDown = beat % 4 === 0;
  const isMid = beat % 4 === 2;
  if (isDown || isMid) {
    const g = t >= 39.0 ? 0.13 : 0.105;
    addSoftBeat(t, isDown ? g : g * 0.68);
  }
}

addPluck(1.65, 76, 0.11, -0.2, 2.2);
addPluck(1.85, 81, 0.095, 0.2, 2.4);
addPluck(54.8, 72, 0.09, -0.25, 2.8);
addPluck(55.25, 76, 0.085, 0.1, 3.0);
addPluck(55.7, 81, 0.105, 0.25, 3.5);

for (const ts of [7.0, 15.0, 23.0, 31.0, 39.0, 46.5, 54.0]) {
  addSwell(ts, 0.065);
}

const dL = Math.floor(0.27 * SAMPLE_RATE);
const dR = Math.floor(0.38 * SAMPLE_RATE);
for (let i = Math.max(dL, dR); i < TOTAL_SAMPLES; i++) {
  left[i] += right[i - dL] * 0.22;
  right[i] += left[i - dR] * 0.22;
}

for (let i = 0; i < TOTAL_SAMPLES; i++) {
  const t = i / SAMPLE_RATE;
  let fade = 1.0;
  if (t < 0.7) fade *= Math.sin((t / 0.7) * Math.PI * 0.5);
  if (t > 57.6) fade *= Math.max(0, Math.cos(((t - 57.6) / 2.4) * Math.PI * 0.5));
  left[i] = Math.tanh(left[i] * 1.18) * fade;
  right[i] = Math.tanh(right[i] * 1.18) * fade;
}

let peak = 0;
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  const a = Math.abs(left[i]);
  const b = Math.abs(right[i]);
  if (a > peak) peak = a;
  if (b > peak) peak = b;
}
const norm = peak > 0 ? 0.82 / peak : 1.0;

const dataBytes = TOTAL_SAMPLES * 2 * 2;
const buf = Buffer.alloc(44 + dataBytes);
buf.write('RIFF', 0);
buf.writeUInt32LE(36 + dataBytes, 4);
buf.write('WAVE', 8);
buf.write('fmt ', 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SAMPLE_RATE, 24);
buf.writeUInt32LE(SAMPLE_RATE * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write('data', 36);
buf.writeUInt32LE(dataBytes, 40);

let off = 44;
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  const l = Math.max(-1, Math.min(1, left[i] * norm));
  const r = Math.max(-1, Math.min(1, right[i] * norm));
  buf.writeInt16LE(Math.round(l * 32767), off);
  buf.writeInt16LE(Math.round(r * 32767), off + 2);
  off += 4;
}

const outDir = path.resolve(process.cwd(), 'public', 'audio');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'delta-theme.wav');
fs.writeFileSync(outFile, buf);
console.log(`Generated ${outFile} (${(buf.length / (1024 * 1024)).toFixed(2)} MB, ${DURATION}s @ ${SAMPLE_RATE}Hz stereo)`);
