import React from 'react';
// Audio is deprecated in types but still functional in Remotion v4
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { Audio, staticFile, AbsoluteFill } from 'remotion';
import { TransitionSeries, springTiming, linearTiming } from '@remotion/transitions';
import { slide } from '@remotion/transitions/slide';
import { fade } from '@remotion/transitions/fade';
import { wipe } from '@remotion/transitions/wipe';

import Scene1  from './scenes/Scene1';
import Scene2  from './scenes/Scene2';
import Scene4  from './scenes/Scene4';
import Scene5  from './scenes/Scene5';
import Scene6  from './scenes/Scene6';
import Scene7  from './scenes/Scene7';
import Scene8  from './scenes/Scene8';
import Scene9  from './scenes/Scene9';
import Scene10 from './scenes/Scene10';
import Scene11 from './scenes/Scene11';
import Scene12 from './scenes/Scene12';

const SLIDE    = springTiming({ config: { damping: 200 }, durationInFrames: 25 });
const FADE_MED  = linearTiming({ durationInFrames: 30 });
const FADE_SLOW = linearTiming({ durationInFrames: 40 });

export const MyComposition: React.FC = () => {
  return (
    <AbsoluteFill>
      <Audio src={staticFile('background.mp3')} volume={0.35} />

      <TransitionSeries>

        {/* ── Problem arc ─────────────────────────────────────── */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <Scene1 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={SLIDE}
        />

        <TransitionSeries.Sequence durationInFrames={150}>
          <Scene2 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={SLIDE}
        />

        <TransitionSeries.Sequence durationInFrames={120}>
          <Scene4 />
        </TransitionSeries.Sequence>

        {/* ── Tone shift: problem → solution ──────────────────── */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={FADE_SLOW}
        />

        {/* ── Solution arc ─────────────────────────────────────── */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <Scene5 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-bottom-left' })}
          timing={SLIDE}
        />

        <TransitionSeries.Sequence durationInFrames={210}>
          <Scene6 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={SLIDE}
        />

        <TransitionSeries.Sequence durationInFrames={150}>
          <Scene7 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={SLIDE}
        />

        <TransitionSeries.Sequence durationInFrames={180}>
          <Scene8 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={SLIDE}
        />

        <TransitionSeries.Sequence durationInFrames={130}>
          <Scene9 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={SLIDE}
        />

        <TransitionSeries.Sequence durationInFrames={130}>
          <Scene10 />
        </TransitionSeries.Sequence>

        {/* ── Trust → Review ───────────────────────────────────── */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={FADE_MED}
        />

        <TransitionSeries.Sequence durationInFrames={180}>
          <Scene11 />
        </TransitionSeries.Sequence>

        {/* ── Review → CTA ─────────────────────────────────────── */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={FADE_MED}
        />

        <TransitionSeries.Sequence durationInFrames={210}>
          <Scene12 />
        </TransitionSeries.Sequence>

      </TransitionSeries>

      {/* Global watermark — always on top of every scene */}
      <div style={{
        position: 'absolute', bottom: 48, right: 48,
        display: 'flex', alignItems: 'center', gap: 10,
        opacity: 0.55, pointerEvents: 'none', zIndex: 100,
      }}>
        <svg width="28" height="28" viewBox="0 0 200 200" style={{ overflow: 'visible', filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.5))' }}>
          <path
            d="M100 178 C100 178 186 128 186 74 C186 38 148 22 118 44 C108 51 100 64 100 64 C100 64 92 51 82 44 C52 22 14 38 14 74 C14 128 100 178 100 178 Z"
            fill="none" stroke="white" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"
          />
          <rect x="91" y="62" width="18" height="60" rx="9" fill="white" />
          <rect x="70" y="83" width="60" height="18" rx="9" fill="white" />
        </svg>
        <span style={{
          fontSize: 26, fontWeight: 700, color: 'white',
          letterSpacing: '0.5px',
          textShadow: '0 1px 6px rgba(0,0,0,0.6)',
        }}>
          dampingi.id
        </span>
      </div>
    </AbsoluteFill>
  );
};
