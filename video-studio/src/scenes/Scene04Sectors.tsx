import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ArchitecturalBackdrop, SectionPill } from '../components/Backdrop';
import { COLORS, FONT_FAMILY } from '../theme';

const CORE_AREAS = ['Yapay Zekâ', 'Yazılım', 'Büyük Veri', 'Veri Analitiği', 'Dijitalleşme'];

const SECTORS = [
  { num: '01', name: 'Savunma Sanayii', sub: 'Akıllı sistemler & yüksek teknoloji' },
  { num: '02', name: 'Havacılık', sub: 'Otonom çözümler & ileri mühendislik' },
  { num: '03', name: 'Sağlık', sub: 'Klinik veri analitiği & karar destek' },
  { num: '04', name: 'Otomotiv', sub: 'Akıllı mobilite & üretim otomasyonu' },
  { num: '05', name: 'Makine & İmalat', sub: 'Endüstriyel dijital dönüşüm' },
  { num: '06', name: 'Tarım', sub: 'Hassas tarım & veri odaklı verimlilik' },
  { num: '07', name: 'Lojistik', sub: 'Tedarik zinciri & rota optimizasyonu' },
  { num: '08', name: 'Enerji', sub: 'Akıllı şebeke & verimlilik çözümleri' }
];

export const Scene04Sectors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headProg = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 22, stiffness: 92 } });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <ArchitecturalBackdrop orbX={24} orbY={28} intensity={1.0} />
      <AbsoluteFill
        style={{
          padding: '74px 110px 84px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <SectionPill label="İhtisas Odakları & Dönüşüm Alanları" progress={headProg} />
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
            5 Çekirdek Teknoloji · <span style={{ color: COLORS.cyanBright }}>8 Stratejik Sektör</span>
          </h2>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 18 }}>
          {CORE_AREAS.map((area, idx) => {
            const p = spring({
              frame: Math.max(0, frame - 26 - idx * 9),
              fps,
              config: { damping: 18, stiffness: 105 }
            });
            return (
              <div
                key={area}
                style={{
                  padding: '16px 32px',
                  borderRadius: 999,
                  background: 'linear-gradient(135deg, rgba(0,160,224,0.24) 0%, rgba(14,29,97,0.72) 100%)',
                  border: '1.5px solid rgba(124,228,255,0.44)',
                  color: COLORS.white,
                  fontSize: 22,
                  fontWeight: 700,
                  boxShadow: '0 12px 30px -10px rgba(0, 160, 224, 0.35)',
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px) scale(${interpolate(p, [0, 1], [0.92, 1])})`
                }}
              >
                {area}
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: 24
          }}
        >
          {SECTORS.map((sec, idx) => {
            const p = spring({
              frame: Math.max(0, frame - 64 - idx * 9),
              fps,
              config: { damping: 20, stiffness: 92 }
            });
            const glow = Math.max(0, 1 - Math.abs(frame - (140 + idx * 34)) / 42);
            return (
              <div
                key={sec.num}
                style={{
                  padding: '28px 28px 30px',
                  borderRadius: 24,
                  background: `linear-gradient(155deg, rgba(255,255,255,${0.065 + glow * 0.06}) 0%, rgba(10,24,64,0.62) 100%)`,
                  border: `1.5px solid rgba(124,228,255,${0.2 + glow * 0.42})`,
                  boxShadow: glow > 0.2 ? '0 18px 42px -12px rgba(41,189,245,0.28)' : '0 16px 36px -14px rgba(3,9,28,0.45)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: COLORS.cyanBright,
                      boxShadow: '0 0 12px #29bdf5'
                    }}
                  />
                  <span style={{ fontSize: 16, fontWeight: 800, color: 'rgba(124,228,255,0.5)' }}>{sec.num}</span>
                </div>
                <div style={{ fontSize: 25, fontWeight: 700, color: COLORS.white, lineHeight: 1.2 }}>{sec.name}</div>
                <div style={{ fontSize: 16.5, color: COLORS.muted, lineHeight: 1.4 }}>{sec.sub}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
