import React from 'react';
import {Composition} from 'remotion';
import {UrutanVideo} from './Video';
import {UrutanCover} from './Cover';
import {FPS, TOTAL_FRAMES} from './data';

export const UrutanRoot: React.FC = () => (
  <>
    <Composition id="UmrohUrutanKota" component={UrutanVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="UmrohUrutanKotaCover" component={UrutanCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
