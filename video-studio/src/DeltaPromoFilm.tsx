import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { DeltaMiniCornerMark } from './components/DeltaLogo';
import { Scene01Intro } from './scenes/Scene01Intro';
import { Scene02Kosgeb } from './scenes/Scene02Kosgeb';
import { Scene03Helix } from './scenes/Scene03Helix';
import { Scene04Sectors } from './scenes/Scene04Sectors';
import { Scene05SupportTargets } from './scenes/Scene05SupportTargets';
import { Scene06CampusExterior } from './scenes/Scene06CampusExterior';
import { Scene07CampusInterior } from './scenes/Scene07CampusInterior';
import { Scene08Outro } from './scenes/Scene08Outro';
import { COLORS, SCENE_DURATIONS, TOTAL_FRAMES, TRANSITION_FRAMES } from './theme';

export const DeltaPromoFilm: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, frame / Math.max(1, TOTAL_FRAMES - 1));
  const cornerOpacity =
    frame < 420
      ? 0
      : frame < 460
        ? interpolate(frame, [420, 460], [0, 0.72])
        : frame > 3200
          ? interpolate(frame, [3200, 3240], [0.72, 0], { extrapolateRight: 'clamp' })
          : 0.72;

  const smoothFade = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  const isPhotoScene = frame >= 2340 && frame <= 3240;

  return (
    <AbsoluteFill lang="tr" style={{ backgroundColor: COLORS.bgDeep }}>
      <Audio src={staticFile('audio/delta-theme.wav')} volume={0.92} />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.intro}>
          <Scene01Intro />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={smoothFade} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.kosgeb}>
          <Scene02Kosgeb />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={smoothFade} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.helix}>
          <Scene03Helix />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={smoothFade} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.sectors}>
          <Scene04Sectors />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={smoothFade} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.support}>
          <Scene05SupportTargets />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={smoothFade} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.campusExterior}>
          <Scene06CampusExterior />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={smoothFade} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.campusInterior}>
          <Scene07CampusInterior />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={smoothFade} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.outro}>
          <Scene08Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {cornerOpacity > 0.01 && <DeltaMiniCornerMark opacity={isPhotoScene ? 0.94 : cornerOpacity} pill={isPhotoScene} />}

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 4,
          background: 'rgba(255, 255, 255, 0.08)',
          zIndex: 50
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #008ad6 0%, #29bdf5 65%, #7ce4ff 100%)'
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
