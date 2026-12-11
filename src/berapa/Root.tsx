import React from 'react';
import {Composition} from 'remotion';
import {BerapaVideo} from './Video';
import {BerapaCover} from './Cover';
import {FPS, TOTAL_FRAMES} from './data';

export const BerapaRoot: React.FC = () => (
  <>
  <Composition id="UmrohBerapa" component={BerapaVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="UmrohBerapaCover" component={BerapaCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
