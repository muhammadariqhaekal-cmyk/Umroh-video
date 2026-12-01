import React from 'react';
import {Composition} from 'remotion';
import {UmrohVideo} from './Video';
import {FPS, TOTAL_FRAMES} from './data';
import {JalanSunyi, JS_SEC} from './stories/JalanSunyi';
import {FaktaSejarah, FS_SEC} from './stories/FaktaSejarah';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="UmrohItinerary"
        component={UmrohVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition id="JalanSunyi" component={JalanSunyi} durationInFrames={Math.round(JS_SEC * 30)} fps={30} width={1080} height={1920} />
      <Composition id="FaktaSejarah" component={FaktaSejarah} durationInFrames={Math.round(FS_SEC * 30)} fps={30} width={1080} height={1920} />
    </>
  );
};
