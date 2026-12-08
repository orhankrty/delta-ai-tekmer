import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ArchitecturalBackdrop } from '../components/Backdrop';
import { DeltaWordmarkLockup } from '../components/DeltaLogo';
import { COLORS, FONT_FAMILY } from '../theme';

export const Scene01Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ringProg = spring({ frame, fps, config: { damping: 24, stiffness: 65 } });
  const badgeProg = spring({ frame: Math.max(0, frame - 84), fps, config: { damping: 22, stiffness: 90 } });
  const mottoProg = spring({ frame: Math.max(0, frame - 110), fps, config: { damping: 22, stiffness: 80 } });

  const subtleZoom = interpolate(frame, [0, 444], [0.97, 1.03]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <ArchitecturalBackdrop orbX={50} orbY={46} intensity={1.15} showWatermark={false} />
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${subtleZoom})`
        }}
      >
        <svg
          viewBox="0 0 900 900"
          width={860}
          height={860}
          fill="none"
          style={{
            position: 'absolute',
            opacity: interpolate(ringProg, [0, 1], [0, 0.28]),
            transform: `scale(${interpolate(ringProg, [0, 1], [0.78, 1])}) rotate(${frame * 0.08}deg)`
          }}
        >
          <circle cx="450" cy="450" r="395" stroke="#7ce4ff" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="6 14" />
          <circle cx="450" cy="450" r="325" stroke="#29bdf5" strokeOpacity="0.22" strokeWidth="1" />
        </svg>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 44,
            zIndex: 2
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 26px',
              borderRadius: 999,
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(124, 228, 255, 0.28)',
              color: COLORS.cyanLight,
              fontSize: 19,
              fontWeight: 600,
              letterSpacing: 1.4,
              opacity: badgeProg,
              transform: `translateY(${interpolate(badgeProg, [0, 1], [16, 0])}px)`
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: COLORS.cyanBright,
                boxShadow: '0 0 12px #29bdf5'
              }}
            />
            <span>Samsun Üniversitesi · KOSGEB Resmî Onaylı TEKMER</span>
          </div>

          <DeltaWordmarkLockup scale={1.18} startFrame={16} />

          <div
            style={{
              fontSize: 27,
              fontWeight: 500,
              letterSpacing: 1.6,
              color: COLORS.ice,
              opacity: mottoProg * 0.9,
              transform: `translateY(${interpolate(mottoProg, [0, 1], [18, 0])}px)`
            }}
          >
            Fikirden Girişime, Projeden Ticarileşmeye
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
