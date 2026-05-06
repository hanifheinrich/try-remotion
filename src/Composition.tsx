import React from 'react';
import { Series, Audio, staticFile, AbsoluteFill } from 'remotion';
import Scene1 from './scenes/Scene1';
import Scene2 from './scenes/Scene2';
import Scene4 from './scenes/Scene4';
import Scene5 from './scenes/Scene5';
import Scene6 from './scenes/Scene6';
import Scene7 from './scenes/Scene7';
import Scene8 from './scenes/Scene8';
import Scene9 from './scenes/Scene9';
import Scene10 from './scenes/Scene10';
import Scene11 from './scenes/Scene11';
import Scene12 from './scenes/Scene12';

export const MyComposition: React.FC = () => {
  const transitionOffset = -15;

  return (
    <AbsoluteFill>
      {/* Perbaikan: Hapus properti placeholder yang menyebabkan error */}
      <Audio 
        src={staticFile("background.mp3")} 
        volume={0.4} 
      />

      <Series>
        {/* Urutan scene Anda tetap sama */}
        <Series.Sequence durationInFrames={90}><Scene1 /></Series.Sequence>
        <Series.Sequence durationInFrames={120} offset={transitionOffset}><Scene2 /></Series.Sequence>
        <Series.Sequence durationInFrames={90} offset={transitionOffset}><Scene4 /></Series.Sequence>
        <Series.Sequence durationInFrames={150} offset={transitionOffset}><Scene5 /></Series.Sequence>
        
        <Series.Sequence durationInFrames={210} offset={transitionOffset}>
          <Scene6 />
        </Series.Sequence>

        <Series.Sequence durationInFrames={140} offset={transitionOffset}><Scene7 /></Series.Sequence>
        <Series.Sequence durationInFrames={180} offset={transitionOffset}><Scene8 /></Series.Sequence>

        <Series.Sequence durationInFrames={110} offset={transitionOffset}><Scene9 /></Series.Sequence>
        <Series.Sequence durationInFrames={110} offset={transitionOffset}><Scene10 /></Series.Sequence>
        
        <Series.Sequence durationInFrames={100} offset={transitionOffset}><Scene11 /></Series.Sequence>
        <Series.Sequence durationInFrames={180} offset={transitionOffset}><Scene12 /></Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};