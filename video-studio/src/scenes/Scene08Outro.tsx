import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CAMPUS_PHOTOS } from '../campus-photos';
import { ArchitecturalBackdrop } from '../components/Backdrop';
import { DeltaWordmarkLockup } from '../components/DeltaLogo';
import { COLORS, FONT_FAMILY } from '../theme';

export const Scene08Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const taglineProg = spring({ frame: Math.max(0, frame - 64), fps, config: { damping: 22, stiffness: 86 } });
  const footProg = spring({ frame: Math.max(0, frame - 92), fps, config: { damping: 22, stiffness: 82 } });
  const fadeOut = interpolate(frame, [312, 356], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep, fontFamily: FONT_FAMILY }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <ArchitecturalBackdrop orbX={50} orbY={48} intensity={1.1} showWatermark={false} />
        <AbsoluteFill style={{ opacity: 0.14 }}>
          <Img
            src={CAMPUS_PHOTOS['tekmer-exterior-sign.jpg']}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'blur(6px) saturate(0.85)',
              transform: `scale(${interpolate(frame, [0, 360], [1.06, 1.12])})`
            }}
          />
        </AbsoluteFill>

        <AbsoluteFill
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            gap: 38,
            padding: '0 120px'
          }}
        >
          <DeltaWordmarkLockup scale={1.16} startFrame={12} />

          <div
            style={{
              fontSize: 34,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: 0.6,
              opacity: taglineProg,
              transform: `translateY(${interpolate(taglineProg, [0, 1], [18, 0])}px)`
            }}
          >
            Geleceğin Teknolojisini <span style={{ color: COLORS.cyanBright }}>Birlikte Üretelim</span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 22,
              padding: '14px 34px',
              borderRadius: 999,
              background: 'rgba(255, 255, 255, 0.065)',
              border: '1px solid rgba(124, 228, 255, 0.3)',
              color: COLORS.ice,
              fontSize: 20,
              fontWeight: 600,
              opacity: footProg,
              transform: `translateY(${interpolate(footProg, [0, 1], [16, 0])}px)`
            }}
          >
            <span>Samsun Üniversitesi Ballıca Kampüsü</span>
            <span style={{ color: COLORS.cyanBright }}>·</span>
            <span>2026 Yılı Sonu</span>
            <span style={{ color: COLORS.cyanBright }}>·</span>
            <span style={{ color: COLORS.cyanLight, fontWeight: 700 }}>samsun.edu.tr</span>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
