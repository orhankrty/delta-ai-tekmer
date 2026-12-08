import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

export const DeltaMarkAnimated: React.FC<{
  size?: number;
  startFrame?: number;
}> = ({ size = 148, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const leftProg = spring({
    frame: local,
    fps,
    config: { damping: 20, stiffness: 90, mass: 1 }
  });
  const rightProg = spring({
    frame: Math.max(0, local - 12),
    fps,
    config: { damping: 20, stiffness: 90, mass: 1 }
  });
  const coreProg = spring({
    frame: Math.max(0, local - 26),
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.8 }
  });

  const leftX = interpolate(leftProg, [0, 1], [-14, 0]);
  const rightX = interpolate(rightProg, [0, 1], [14, 0]);
  const coreScale = interpolate(coreProg, [0, 1], [0.2, 1]);

  return (
    <svg
      viewBox="0 0 72 68"
      width={size}
      height={Math.round((size * 68) / 72)}
      fill="none"
      style={{
        overflow: 'visible',
        filter: 'drop-shadow(0 18px 42px rgba(0, 160, 224, 0.32))'
      }}
    >
      <defs>
        <linearGradient id="remMarkL" x1="0%" y1="100%" x2="80%" y2="0%">
          <stop offset="0%" stopColor="#d6eeff" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id="remMarkR" x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#7ee6ff" />
          <stop offset="100%" stopColor="#009ce0" />
        </linearGradient>
      </defs>
      <g transform={`translate(${leftX}, 1)`} opacity={leftProg}>
        <path
          d="M34.3 2.9 C35.1 1.5 36.9 1.5 37.7 2.9 L42.5 13.8 L20.7 53.5 H38.0 L32.2 64 H3.6 C1.8 64 0.8 62.1 1.7 60.5 Z"
          fill="url(#remMarkL)"
        />
      </g>
      <g transform={`translate(${rightX}, 1)`} opacity={rightProg}>
        <path
          d="M45.7 19.6 L68.3 60.5 C69.2 62.1 68.2 64 66.4 64 H37.4 L43.2 53.5 H51.3 L38.2 29.6 Z"
          fill="url(#remMarkR)"
        />
      </g>
      <g
        transform={`translate(36, 44.5) scale(${coreScale}) translate(-36, -43.5)`}
        opacity={coreProg}
      >
        <polygon points="36,36.5 42.6,48.5 29.4,48.5" fill={COLORS.cyanLight} />
      </g>
    </svg>
  );
};

export const DeltaWordmarkLockup: React.FC<{
  scale?: number;
  startFrame?: number;
}> = ({ scale = 1, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const lineProg = spring({
    frame: Math.max(0, local - 18),
    fps,
    config: { damping: 22, stiffness: 100 }
  });
  const textProg = spring({
    frame: Math.max(0, local - 24),
    fps,
    config: { damping: 20, stiffness: 92 }
  });
  const subProg = spring({
    frame: Math.max(0, local - 38),
    fps,
    config: { damping: 22, stiffness: 86 }
  });

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 32 * scale,
        fontFamily: FONT_FAMILY
      }}
    >
      <DeltaMarkAnimated size={136 * scale} startFrame={startFrame} />
      <div
        style={{
          width: 2.5 * scale,
          height: 112 * scale,
          background: 'linear-gradient(180deg, rgba(124,228,255,0) 0%, rgba(124,228,255,0.68) 50%, rgba(124,228,255,0) 100%)',
          transform: `scaleY(${lineProg})`,
          transformOrigin: 'center'
        }}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10 * scale
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 18 * scale,
            fontSize: 66 * scale,
            lineHeight: 1,
            letterSpacing: 2.2 * scale,
            opacity: textProg,
            transform: `translateY(${interpolate(textProg, [0, 1], [18, 0])}px)`
          }}
        >
          <span style={{ fontWeight: 800, color: COLORS.white }}>DELTA</span>
          <span style={{ fontWeight: 500, color: COLORS.cyanBright }}>AI</span>
          <span style={{ fontWeight: 700, color: '#eef6ff' }}>TEKMER</span>
        </div>
        <div
          style={{
            fontSize: 21 * scale,
            fontWeight: 600,
            letterSpacing: 5.4 * scale,
            color: COLORS.muted,
            opacity: subProg,
            transform: `translateY(${interpolate(subProg, [0, 1], [12, 0])}px)`
          }}
        >
          YAPAY ZEKÂ VE DİJİTALLEŞME MERKEZİ
        </div>
      </div>
    </div>
  );
};

export const DeltaMiniCornerMark: React.FC<{ opacity?: number; pill?: boolean }> = ({
  opacity = 0.55,
  pill = false
}) => (
  <div
    style={{
      position: 'absolute',
      top: 42,
      right: 64,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: pill ? '8px 18px' : 0,
      borderRadius: pill ? 999 : 0,
      background: pill ? 'rgba(6, 15, 38, 0.68)' : 'transparent',
      border: pill ? '1px solid rgba(124, 228, 255, 0.28)' : 'none',
      opacity,
      zIndex: 40,
      fontFamily: FONT_FAMILY,
      pointerEvents: 'none'
    }}
  >
    <svg viewBox="0 0 72 68" width={26} height={24} fill="none">
      <g transform="translate(0, 1)">
        <path
          d="M34.3 2.9 C35.1 1.5 36.9 1.5 37.7 2.9 L42.5 13.8 L20.7 53.5 H38.0 L32.2 64 H3.6 C1.8 64 0.8 62.1 1.7 60.5 Z"
          fill="#ffffff"
        />
        <path
          d="M45.7 19.6 L68.3 60.5 C69.2 62.1 68.2 64 66.4 64 H37.4 L43.2 53.5 H51.3 L38.2 29.6 Z"
          fill="#46ccff"
        />
        <polygon points="36,36.5 42.6,48.5 29.4,48.5" fill="#7ce4ff" />
      </g>
    </svg>
    <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: 2.2, color: 'rgba(255,255,255,0.92)' }}>
      DELTA AI TEKMER
    </span>
  </div>
);
