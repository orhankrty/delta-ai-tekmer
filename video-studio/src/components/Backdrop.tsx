import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLORS } from '../theme';

export const ArchitecturalBackdrop: React.FC<{
  orbX?: number;
  orbY?: number;
  intensity?: number;
  showWatermark?: boolean;
}> = ({ orbX = 76, orbY = 34, intensity = 1, showWatermark = true }) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame / 110) * 32;
  const driftY = Math.cos(frame / 130) * 22;
  const rot = (frame * 0.04) % 360;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(138deg, ${COLORS.bgDeep} 0%, ${COLORS.bgMid} 52%, ${COLORS.bgAccent} 100%)`,
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(124,228,255,0.038) 1px, transparent 1px), linear-gradient(90deg, rgba(124,228,255,0.038) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0.9) 0%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0.9) 0%, transparent 78%)'
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${orbX}%`,
          top: `${orbY}%`,
          width: 920,
          height: 920,
          transform: `translate(-50%, -50%) translate3d(${driftX}px, ${driftY}px, 0)`,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(41,189,245,${0.22 * intensity}) 0%, rgba(0,138,214,${0.08 * intensity}) 42%, transparent 70%)`
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${100 - orbX}%`,
          top: `${100 - orbY}%`,
          width: 780,
          height: 780,
          transform: `translate(-50%, -50%) translate3d(${-driftX * 0.7}px, ${-driftY * 0.7}px, 0)`,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(20,52,140,${0.34 * intensity}) 0%, transparent 68%)`
        }}
      />
      {showWatermark && (
        <svg
          viewBox="0 0 600 600"
          width={680}
          height={680}
          fill="none"
          style={{
            position: 'absolute',
            right: -110,
            top: -110,
            opacity: 0.16,
            transform: `rotate(${rot}deg)`
          }}
        >
          <circle cx="300" cy="300" r="260" stroke="#7ce4ff" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="10 12" />
          <ellipse cx="300" cy="300" rx="280" ry="128" transform="rotate(-26 300 300)" stroke="#29bdf5" strokeOpacity="0.42" strokeWidth="2" />
          <ellipse cx="300" cy="300" rx="255" ry="110" transform="rotate(34 300 300)" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.4" />
        </svg>
      )}
    </AbsoluteFill>
  );
};

export const SectionPill: React.FC<{ label: string; progress?: number }> = ({ label, progress = 1 }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 22px',
      borderRadius: 999,
      background: 'rgba(41, 189, 245, 0.12)',
      border: '1px solid rgba(124, 228, 255, 0.3)',
      color: COLORS.cyanLight,
      fontSize: 18,
      fontWeight: 700,
      letterSpacing: 2.2,
      opacity: progress,
      transform: `translateY(${(1 - progress) * 14}px)`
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
    <span>{label.toLocaleUpperCase('tr-TR')}</span>
  </div>
);
