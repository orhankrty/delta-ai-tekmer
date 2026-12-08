import { loadFont } from '@remotion/google-fonts/Poppins';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin', 'latin-ext']
});

export const FONT_FAMILY = fontFamily;

export const COLORS = {
  bgDeep: '#040a1d',
  bgMid: '#0a1942',
  bgAccent: '#10286b',
  navy: '#0e1d61',
  cyan: '#00a0e0',
  cyanBright: '#29bdf5',
  cyanLight: '#7ce4ff',
  white: '#ffffff',
  ice: '#d6ecff',
  muted: '#9bc5eb',
  glassBg: 'rgba(255, 255, 255, 0.055)',
  glassBorder: 'rgba(124, 228, 255, 0.2)',
  glassDark: 'rgba(6, 15, 38, 0.72)'
} as const;

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TRANSITION_FRAMES = 24;

export const SCENE_DURATIONS = {
  intro: 444,
  kosgeb: 504,
  helix: 504,
  sectors: 504,
  support: 504,
  campusExterior: 474,
  campusInterior: 474,
  outro: 360
} as const;

export const TOTAL_FRAMES =
  SCENE_DURATIONS.intro +
  SCENE_DURATIONS.kosgeb +
  SCENE_DURATIONS.helix +
  SCENE_DURATIONS.sectors +
  SCENE_DURATIONS.support +
  SCENE_DURATIONS.campusExterior +
  SCENE_DURATIONS.campusInterior +
  SCENE_DURATIONS.outro -
  7 * TRANSITION_FRAMES;
