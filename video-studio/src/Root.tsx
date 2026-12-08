import React from 'react';
import { Composition, Still } from 'remotion';
import { DeltaPromoFilm } from './DeltaPromoFilm';
import { DeltaPromoPoster } from './DeltaPromoPoster';
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from './theme';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="DeltaPromoFilm"
      component={DeltaPromoFilm}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
    <Still
      id="DeltaPromoPoster"
      component={DeltaPromoPoster}
      width={WIDTH}
      height={HEIGHT}
    />
  </>
);
