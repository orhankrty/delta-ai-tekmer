import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ArchitecturalBackdrop, SectionPill } from '../components/Backdrop';
import { COLORS, FONT_FAMILY } from '../theme';

export const Scene02Kosgeb: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillProg = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 22, stiffness: 95 } });
  const titleProg = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 20, stiffness: 86 } });
  const bodyProg = spring({ frame: Math.max(0, frame - 38), fps, config: { damping: 22, stiffness: 82 } });
  const cardProg = spring({ frame: Math.max(0, frame - 32), fps, config: { damping: 18, stiffness: 82 } });
  const chip1 = spring({ frame: Math.max(0, frame - 74), fps, config: { damping: 20, stiffness: 90 } });
  const chip2 = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 20, stiffness: 90 } });

  const countVal = interpolate(frame, [42, 168], [0, 19.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic)
  });
  const formattedCount = countVal.toFixed(1).replace('.', ',');

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <ArchitecturalBackdrop orbX={78} orbY={48} intensity={1.05} />
      <AbsoluteFill
        style={{
          padding: '96px 110px',
          display: 'grid',
          gridTemplateColumns: '1.08fr 0.92fr',
          gap: 72,
          alignItems: 'center'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 28 }}>
          <SectionPill label="KOSGEB Resmî Onaylı Teknoloji Merkezi" progress={pillProg} />
          <h1
            style={{
              margin: 0,
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.12,
              color: COLORS.white,
              letterSpacing: -0.8,
              opacity: titleProg,
              transform: `translateY(${interpolate(titleProg, [0, 1], [26, 0])}px)`
            }}
          >
            Fikirden Girişime,
            <br />
            <span style={{ color: COLORS.cyanBright }}>Projeden Ticarileşmeye</span>
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 25,
              lineHeight: 1.56,
              color: COLORS.ice,
              opacity: bodyProg * 0.88,
              maxWidth: 760,
              transform: `translateY(${interpolate(bodyProg, [0, 1], [18, 0])}px)`
            }}
          >
            Samsun Üniversitesi öncülüğünde, özel sektör ve sivil toplum kuruluşlarının iş birliğiyle
            kurulan DELTA AI TEKMER; bölgenin yapay zekâ ve dijitalleşme üssü olarak yükseliyor.
          </p>
        </div>

        <div
          style={{
            borderRadius: 34,
            padding: '54px 50px',
            background: 'linear-gradient(155deg, rgba(255,255,255,0.085) 0%, rgba(14,29,97,0.52) 100%)',
            border: '1.5px solid rgba(124, 228, 255, 0.34)',
            boxShadow: '0 34px 80px -20px rgba(2, 8, 26, 0.62), inset 0 1px 0 rgba(255,255,255,0.2)',
            display: 'flex',
            flexDirection: 'column',
            gap: 26,
            opacity: cardProg,
            transform: `translateY(${interpolate(cardProg, [0, 1], [34, 0])}px) scale(${interpolate(cardProg, [0, 1], [0.95, 1])})`
          }}
        >
          <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: 2.4, color: COLORS.cyanLight }}>
            KOSGEB TEKNOLOJİ MERKEZİ DESTEK PROGRAMI
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <span
              style={{
                fontSize: 108,
                fontWeight: 800,
                lineHeight: 0.96,
                color: COLORS.white,
                fontVariantNumeric: 'tabular-nums',
                letterSpacing: -2
              }}
            >
              {formattedCount}
            </span>
            <span style={{ fontSize: 38, fontWeight: 700, color: COLORS.cyanBright }}>Milyon TL</span>
          </div>
          <div style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.45, color: COLORS.ice }}>
            3 yıl boyunca geri ödemesiz resmî kuruluş desteği ve TEKMER adı kullanım hakkı onayı.
          </div>
          <div style={{ height: 1, background: 'rgba(124,228,255,0.2)' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <div
              style={{
                padding: '18px 20px',
                borderRadius: 18,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(124,228,255,0.18)',
                opacity: chip1,
                transform: `translateY(${interpolate(chip1, [0, 1], [14, 0])}px)`
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.muted, marginBottom: 4 }}>FAALİYET HEDEFİ</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.white }}>2026 Yılı Sonu</div>
            </div>
            <div
              style={{
                padding: '18px 20px',
                borderRadius: 18,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(124,228,255,0.18)',
                opacity: chip2,
                transform: `translateY(${interpolate(chip2, [0, 1], [14, 0])}px)`
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.muted, marginBottom: 4 }}>YERLEŞKE KONUMU</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.white }}>Ballıca Kampüsü</div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
