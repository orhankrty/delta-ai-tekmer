import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ArchitecturalBackdrop, SectionPill } from '../components/Backdrop';
import { DeltaMarkAnimated } from '../components/DeltaLogo';
import { COLORS, FONT_FAMILY } from '../theme';

const PILLARS = [
  {
    num: '01',
    title: 'Üniversite',
    org: 'Samsun Üniversitesi',
    desc: 'Araştırma projeleri, proje tabanlı eğitim, Millî Teknoloji Atölyesi ve akademik mentörlük gücü.',
    x: 110,
    y: 295
  },
  {
    num: '02',
    title: 'Özel Sektör',
    org: 'Sanayi & Teknoloji Ortakları',
    desc: 'Gerçek sanayi problemleri, ürün doğrulama, pilot uygulama ve ticarileşme bağlantıları.',
    x: 1270,
    y: 295
  },
  {
    num: '03',
    title: 'Sivil Toplum Kuruluşları',
    org: 'Bölgesel Ekosistem Paydaşları',
    desc: 'Samsun ve Karadeniz Bölgesi girişimcilik kültürünü büyüten kurumsal iş birliği ağı.',
    x: 110,
    y: 665
  },
  {
    num: '04',
    title: 'Kamu Destekleri',
    org: 'KOSGEB & Kamu Mekanizmaları',
    desc: '19,5 Milyon TL kuruluş desteği, ulusal destek programları ve sürdürülebilir yönetişim.',
    x: 1270,
    y: 665
  }
];

export const Scene03Helix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headProg = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 22, stiffness: 90 } });
  const lineProg = interpolate(frame, [24, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pulse = 1 + Math.sin(frame / 28) * 0.03;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <ArchitecturalBackdrop orbX={50} orbY={54} intensity={1.1} />

      <div
        style={{
          position: 'absolute',
          top: 72,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          zIndex: 5
        }}
      >
        <SectionPill label="Yönetişim & İş Birliği Mimarisi" progress={headProg} />
        <h2
          style={{
            margin: 0,
            fontSize: 54,
            fontWeight: 800,
            color: COLORS.white,
            letterSpacing: -0.6,
            opacity: headProg,
            transform: `translateY(${interpolate(headProg, [0, 1], [18, 0])}px)`
          }}
        >
          Dörtlü Sarmal İş Birliği Modeli
        </h2>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        width={1920}
        height={1080}
        fill="none"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <circle cx="960" cy="590" r="195" stroke="#7ce4ff" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="8 10" />
        {[
          [960, 590, 650, 415],
          [960, 590, 1270, 415],
          [960, 590, 650, 785],
          [960, 590, 1270, 785]
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x1 + (x2 - x1) * lineProg}
            y2={y1 + (y2 - y1) * lineProg}
            stroke="#29bdf5"
            strokeOpacity="0.6"
            strokeWidth="2.4"
            strokeDasharray="8 6"
          />
        ))}
        <circle cx="960" cy="590" r="132" fill="#07153a" stroke="rgba(124,228,255,0.48)" strokeWidth="2.2" />
      </svg>

      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 590,
          transform: `translate(-50%, -50%) scale(${pulse})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          zIndex: 4
        }}
      >
        <DeltaMarkAnimated size={102} startFrame={10} />
        <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: 2.4, color: COLORS.cyanLight }}>
          DELTA AI
        </span>
      </div>

      {PILLARS.map((item, idx) => {
        const p = spring({
          frame: Math.max(0, frame - 34 - idx * 16),
          fps,
          config: { damping: 19, stiffness: 88 }
        });
        const fromX = idx % 2 === 0 ? -32 : 32;
        return (
          <div
            key={item.num}
            style={{
              position: 'absolute',
              left: item.x,
              top: item.y,
              width: 540,
              padding: '32px 34px',
              borderRadius: 26,
              background: 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(10,24,64,0.68) 100%)',
              border: '1px solid rgba(124,228,255,0.26)',
              boxShadow: '0 24px 54px -18px rgba(3, 9, 28, 0.55)',
              opacity: p,
              transform: `translate3d(${interpolate(p, [0, 1], [fromX, 0])}px, ${interpolate(p, [0, 1], [14, 0])}px, 0)`
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.cyanBright, letterSpacing: 1.8 }}>
                {item.org.toLocaleUpperCase('tr-TR')}
              </span>
              <span style={{ fontSize: 20, fontWeight: 800, color: 'rgba(124,228,255,0.42)' }}>{item.num}</span>
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.white, marginBottom: 10 }}>{item.title}</div>
            <div style={{ fontSize: 19, lineHeight: 1.5, color: COLORS.ice, opacity: 0.88 }}>{item.desc}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
