import React from 'react';
import {Composition} from 'remotion';
import {HaramVideo} from './Video';
import {HaramCover} from './Cover';
import {FPS, TOTAL_FRAMES} from './data';

export const HaramRoot: React.FC = () => (
  <>
    <Composition id="UmrohHaramPatokan" component={HaramVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="UmrohHaramPatokanCover" component={HaramCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
