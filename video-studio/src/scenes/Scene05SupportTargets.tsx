import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ArchitecturalBackdrop, SectionPill } from '../components/Backdrop';
import { COLORS, FONT_FAMILY } from '../theme';

const STEPS = [
  { num: '01', title: 'Ön Kuluçka', sub: 'Fikir, eğitim & mentörlük' },
  { num: '02', title: 'Kuluçka & Ar-Ge', sub: 'Çalışma alanı & prototipleme' },
  { num: '03', title: 'Millî Teknoloji', sub: 'Atölye & TEKNOFEST köprüsü' },
  { num: '04', title: 'Şirketleşme', sub: 'Fikrî & sınai mülkiyet hakları' },
  { num: '05', title: 'Global Açılım', sub: 'Finansman & yatırımcı ağı' }
];

const TARGETS = [
  { max: 24, suffix: '', unit: 'Girişim', label: 'İlk 3 Yılda Desteklenen Teknoloji Girişimi' },
  { max: 30, suffix: '', unit: 'Girişim', label: '5 Yıl İçinde Toplam Girişim Hedefi' },
  { max: 12, suffix: '+', unit: 'Ölçeklenme', label: 'Ulusal & Uluslararası Pazarlara Açılan Girişim' }
];

export const Scene05SupportTargets: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headProg = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 22, stiffness: 92 } });
  const beamProg = interpolate(frame, [28, 175], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic)
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <ArchitecturalBackdrop orbX={72} orbY={74} intensity={1.08} />
      <AbsoluteFill
        style={{
          padding: '74px 110px 84px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <SectionPill label="Bütüncül Destek Modeli & 5 Yıllık Hedefler" progress={headProg} />
          <h2
            style={{
              margin: 0,
              fontSize: 52,
              fontWeight: 800,
              color: COLORS.white,
              letterSpacing: -0.6,
              opacity: headProg,
              transform: `translateY(${interpolate(headProg, [0, 1], [18, 0])}px)`
            }}
          >
            Ön Kuluçkadan <span style={{ color: COLORS.cyanBright }}>Küresel Pazarlara</span>
          </h2>
        </div>

        <div style={{ position: 'relative', padding: '18px 0 8px' }}>
          <div
            style={{
              position: 'absolute',
              left: 162,
              right: 162,
              top: 52,
              height: 4,
              borderRadius: 99,
              background: 'rgba(124,228,255,0.16)'
            }}
          >
            <div
              style={{
                width: `${beamProg * 100}%`,
                height: '100%',
                borderRadius: 99,
                background: 'linear-gradient(90deg, #008ad6 0%, #29bdf5 60%, #ffffff 100%)',
                boxShadow: '0 0 18px rgba(41,189,245,0.85)'
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20, position: 'relative', zIndex: 2 }}>
            {STEPS.map((st, idx) => {
              const p = spring({
                frame: Math.max(0, frame - 26 - idx * 20),
                fps,
                config: { damping: 18, stiffness: 95 }
              });
              return (
                <div
                  key={st.num}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: 16,
                    opacity: p,
                    transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px)`
                  }}
                >
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: '50%',
                      background: 'linear-gradient(145deg, #0e2466 0%, #008ad6 100%)',
                      border: '2px solid rgba(124,228,255,0.72)',
                      boxShadow: '0 10px 26px rgba(0,160,224,0.36)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 22,
                      fontWeight: 800,
                      color: COLORS.white
                    }}
                  >
                    {st.num}
                  </div>
                  <div style={{ fontSize: 23, fontWeight: 700, color: COLORS.white }}>{st.title}</div>
                  <div style={{ fontSize: 16.5, color: COLORS.muted, lineHeight: 1.4, maxWidth: 240 }}>{st.sub}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
          {TARGETS.map((t, idx) => {
            const cardP = spring({
              frame: Math.max(0, frame - 125 - idx * 18),
              fps,
              config: { damping: 20, stiffness: 86 }
            });
            const val = Math.round(
              interpolate(frame, [135 + idx * 18, 225 + idx * 18], [0, t.max], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic)
              })
            );
            return (
              <div
                key={t.label}
                style={{
                  padding: '38px 36px',
                  borderRadius: 28,
                  background: 'linear-gradient(150deg, rgba(255,255,255,0.085) 0%, rgba(10,24,64,0.62) 100%)',
                  border: '1.5px solid rgba(124,228,255,0.28)',
                  boxShadow: '0 24px 54px -18px rgba(3,9,28,0.52)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  opacity: cardP,
                  transform: `translateY(${interpolate(cardP, [0, 1], [28, 0])}px)`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                  <span
                    style={{
                      fontSize: 78,
                      fontWeight: 800,
                      lineHeight: 1,
                      color: COLORS.white,
                      fontVariantNumeric: 'tabular-nums'
                    }}
                  >
                    {val}
                    {t.suffix}
                  </span>
                  <span style={{ fontSize: 28, fontWeight: 700, color: COLORS.cyanBright }}>{t.unit}</span>
                </div>
                <div style={{ fontSize: 20, fontWeight: 500, color: COLORS.ice, lineHeight: 1.4 }}>{t.label}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
