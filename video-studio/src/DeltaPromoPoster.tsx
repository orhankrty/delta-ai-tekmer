import React from 'react';
import { AbsoluteFill, Img } from 'remotion';
import { CAMPUS_PHOTOS } from './campus-photos';
import { ArchitecturalBackdrop } from './components/Backdrop';
import { DeltaWordmarkLockup } from './components/DeltaLogo';
import { COLORS, FONT_FAMILY } from './theme';

export const DeltaPromoPoster: React.FC = () => (
  <AbsoluteFill lang="tr" style={{ backgroundColor: COLORS.bgDeep, fontFamily: FONT_FAMILY, overflow: 'hidden' }}>
    <ArchitecturalBackdrop orbX={50} orbY={50} intensity={1.15} showWatermark={false} />
    <AbsoluteFill style={{ opacity: 0.16 }}>
      <Img
        src={CAMPUS_PHOTOS['tekmer-exterior-sign.jpg']}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 56%',
          filter: 'blur(3px) saturate(0.88)'
        }}
      />
    </AbsoluteFill>
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse at 50% 50%, rgba(5, 13, 38, 0.35) 0%, rgba(5, 13, 38, 0.84) 76%, rgba(4, 10, 29, 0.94) 100%)'
      }}
    />

    <svg
      viewBox="0 0 1920 1080"
      width={1920}
      height={1080}
      fill="none"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <circle cx="960" cy="540" r="142" stroke="#7ce4ff" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="8 12" />
      <circle cx="960" cy="540" r="98" stroke="#29bdf5" strokeOpacity="0.34" strokeWidth="1.5" />
    </svg>

    <div
      style={{
        position: 'absolute',
        top: 108,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 28
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 26px',
          borderRadius: 999,
          background: 'rgba(6, 15, 38, 0.72)',
          border: '1px solid rgba(124, 228, 255, 0.34)',
          color: COLORS.cyanLight,
          fontSize: 20,
          fontWeight: 600,
          letterSpacing: 1.4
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

      <DeltaWordmarkLockup scale={0.94} startFrame={-200} />
    </div>

    <div
      style={{
        position: 'absolute',
        bottom: 108,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 18
      }}
    >
      <div style={{ fontSize: 34, fontWeight: 700, color: COLORS.white, letterSpacing: 0.6 }}>
        Fikirden Girişime, <span style={{ color: COLORS.cyanBright }}>Projeden Ticarileşmeye</span>
      </div>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 20,
          padding: '12px 30px',
          borderRadius: 999,
          background: 'rgba(6, 15, 38, 0.68)',
          border: '1px solid rgba(124, 228, 255, 0.26)',
          color: COLORS.ice,
          fontSize: 20,
          fontWeight: 600
        }}
      >
        <span>19,5 Milyon TL KOSGEB Desteği</span>
        <span style={{ color: COLORS.cyanBright }}>·</span>
        <span>Dörtlü Sarmal</span>
        <span style={{ color: COLORS.cyanBright }}>·</span>
        <span>Ballıca Kampüsü</span>
      </div>
    </div>
  </AbsoluteFill>
);
