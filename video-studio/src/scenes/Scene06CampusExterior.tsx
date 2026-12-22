import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame } from 'remotion';
import { CAMPUS_PHOTOS, type CampusPhotoFile } from '../campus-photos';
import { COLORS, FONT_FAMILY } from '../theme';

export interface CampusSlideItem {
  file: CampusPhotoFile;
  step: string;
  title: string;
  subtitle: string;
  panDir: number;
  objectPosition?: string;
}

export const CampusPhotoMontage: React.FC<{
  badge: string;
  slides: CampusSlideItem[];
}> = ({ badge, slides }) => {
  const frame = useCurrentFrame();
  const fadeLen = 24;
  const segLen = 150;

  const activeIdx = Math.min(slides.length - 1, Math.floor(frame / segLen));
  const activeSlide = slides[activeIdx];
  const localInSeg = frame - activeIdx * segLen;
  const capOpacity = interpolate(
    localInSeg,
    [0, 18, segLen - 18, segLen],
    [0, 1, 1, activeIdx === slides.length - 1 ? 1 : 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const capY = interpolate(localInSeg, [0, 22], [14, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic)
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep, fontFamily: FONT_FAMILY, overflow: 'hidden' }}>
      {slides.map((sl, idx) => {
        const start = idx * segLen;
        const end = idx === slides.length - 1 ? 474 : start + segLen + fadeLen;
        const opacity =
          idx === 0
            ? interpolate(frame, [end - fadeLen, end], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            : idx === slides.length - 1
              ? interpolate(frame, [start, start + fadeLen], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
              : interpolate(frame, [start, start + fadeLen, end - fadeLen, end], [0, 1, 1, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp'
                });

        if (opacity <= 0.001) return null;

        const prog = interpolate(frame, [start, end], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp'
        });
        const scale = interpolate(prog, [0, 1], [1.01, 1.08]);
        const tx = interpolate(prog, [0, 1], [-18 * sl.panDir, 18 * sl.panDir]);

        return (
          <AbsoluteFill key={sl.file} style={{ opacity }}>
            <Img
              src={CAMPUS_PHOTOS[sl.file]}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: sl.objectPosition || 'center center',
                transform: `scale(${scale}) translate3d(${tx}px, 0, 0)`
              }}
            />
          </AbsoluteFill>
        );
      })}

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(4,10,29,0.44) 0%, rgba(4,10,29,0.06) 28%, rgba(4,10,29,0.08) 62%, rgba(4,10,29,0.74) 100%)',
          pointerEvents: 'none'
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 64,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 22px',
          borderRadius: 999,
          background: 'rgba(6, 15, 38, 0.68)',
          border: '1px solid rgba(124, 228, 255, 0.3)',
          color: COLORS.cyanLight,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 2
        }}
      >
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS.cyanBright }} />
        <span>{badge}</span>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 64,
          bottom: 64,
          maxWidth: 780,
          padding: '28px 34px',
          borderRadius: 24,
          background: 'rgba(6, 15, 38, 0.72)',
          border: '1px solid rgba(124, 228, 255, 0.28)',
          boxShadow: '0 24px 60px rgba(2, 8, 26, 0.55)',
          opacity: capOpacity,
          transform: `translateY(${capY}px)`
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 999,
              background: 'rgba(0, 160, 224, 0.24)',
              border: '1px solid rgba(124, 228, 255, 0.4)',
              color: COLORS.cyanLight,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 1.2
            }}
          >
            {activeSlide.step}
          </span>
          <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: 1.6, color: COLORS.muted }}>
            SAMSUN ÜNİVERSİTESİ BALLICA KAMPÜSÜ
          </span>
        </div>
        <div style={{ fontSize: 34, fontWeight: 800, color: COLORS.white, lineHeight: 1.2, marginBottom: 6 }}>
          {activeSlide.title}
        </div>
        <div style={{ fontSize: 20, color: COLORS.ice, opacity: 0.9, lineHeight: 1.45 }}>
          {activeSlide.subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene06CampusExterior: React.FC = () => (
  <CampusPhotoMontage
    badge="BALLICA KAMPÜSÜ · FİZİKİ YERLEŞİM"
    slides={[
      {
        file: 'tekmer-exterior-wide.jpg',
        step: '01 / 06',
        title: 'Ballıca Kampüsü Teknoloji Merkezi Yerleşkesi',
        subtitle: 'Samsun Üniversitesi kampüs ekosistemi içinde erişilebilir giriş ve otopark bağlantısıyla modern merkez.',
        panDir: 1
      },
      {
        file: 'tekmer-entrance-ramp.jpg',
        step: '02 / 06',
        title: 'Engelsiz Erişim & Dış Rampa Bağlantısı',
        subtitle: 'Hissedilebilir yürüyüş yolu, dış rampa ve kapsayıcı fiziksel erişim standartları.',
        panDir: -1
      },
      {
        file: 'tekmer-exterior-sign.jpg',
        step: '03 / 06',
        title: 'DELTA AI TEKMER Ana Girişi',
        subtitle: 'Girişimciler, akademisyenler, araştırmacılar ve sanayi paydaşları için ortak buluşma kapısı.',
        panDir: 1,
        objectPosition: 'center 52%'
      }
    ]}
  />
);
