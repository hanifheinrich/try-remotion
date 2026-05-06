import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import { colors } from '../styles';

export default function Scene2() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Logic Transisi (Disesuaikan untuk 120 frame)
  const entrance = spring({ frame, fps, config: { damping: 15 } });
  
  // Exit mulai di frame 105 sampai 120
  const exit = interpolate(
    frame, 
    [105, 120], 
    [1, 0], 
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // 2. Anxiety Shake
  const shakeX = Math.sin(frame * 1.2) * 5 * (1 - entrance); 
  const shakeY = Math.cos(frame * 1.2) * 3;

  // 3. UI Elements Entrance
  const textSpr = spring({ frame: frame - 10, fps, config: { stiffness: 100 } });
  const searchBarSpr = spring({ frame: frame - 25, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Poppins, sans-serif',
        opacity: exit, 
      }}
    >
      <div style={{
        transform: `translate(${shakeX}px, ${shakeY}px) translateY(${interpolate(entrance, [0, 1], [100, 0])}px)`,
        textAlign: 'center',
        width: '100%',
        padding: '0 100px'
      }}>
        
        {/* Headline Masalah */}
        <div style={{ opacity: textSpr, transform: `scale(${interpolate(textSpr, [0, 1], [0.9, 1])})` }}>
          <h2 style={{ 
            fontSize: 55, 
            color: colors.sub, 
            fontWeight: 600, 
            margin: 0,
            letterSpacing: '-1px' 
          }}>
            Bingung cari
          </h2>
          <h1 style={{ 
            fontSize: 140, 
            fontWeight: 900, 
            color: colors.primary, 
            lineHeight: 0.9,
            margin: '10px 0 60px 0',
            letterSpacing: '-5px'
          }}>
            DI MANA?
          </h1>
        </div>

        {/* SEARCH BAR MOCKUP */}
        <div style={{
          width: '100%',
          height: 140,
          backgroundColor: 'white',
          borderRadius: 35,
          border: `4px solid ${colors.primary}22`,
          boxShadow: '0 30px 60px rgba(0,0,0,0.06)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 40px',
          transform: `scale(${searchBarSpr})`,
          opacity: searchBarSpr,
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ 
            width: 40, 
            height: 40, 
            borderRadius: '50%', 
            border: `5px solid ${colors.primary}`, 
            marginRight: 25,
            position: 'relative'
          }}>
            <div style={{ 
              position: 'absolute', 
              width: 5, 
              height: 20, 
              backgroundColor: colors.primary, 
              bottom: -10, 
              right: -5, 
              transform: 'rotate(-45deg)' 
            }} />
          </div>

          {/* Typing Simulation (Tetap smooth di durasi panjang) */}
          <div style={{ fontSize: 40, color: colors.sub, fontWeight: 500 }}>
            { "Cari alat medis...".substring(0, Math.floor(frame / 3)) }
            <span style={{ opacity: (frame % 20 < 10) ? 1 : 0, color: colors.primary }}>|</span>
          </div>

          {/* Progress Bar (Dibuat seolah-olah macet lebih lama) */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            height: 8,
            backgroundColor: colors.primary,
            width: `${interpolate(frame, [30, 100], [0, 75])}%`, 
            opacity: 0.3
          }} />
        </div>

        {/* Warning Badge */}
        <div style={{
          marginTop: 60,
          padding: '15px 40px',
          backgroundColor: '#FFF1F2',
          borderRadius: 20,
          display: 'inline-block',
          color: '#E11D48',
          fontSize: 32,
          fontWeight: 700,
          opacity: interpolate(frame, [50, 65], [0, 1], {extrapolateLeft: 'clamp'}),
          transform: `translateY(${interpolate(frame, [50, 65], [20, 0], {extrapolateLeft: 'clamp'})}px)`
        }}>
          ⚠️ Stok alat sewa kosong
        </div>
      </div>
    </AbsoluteFill>
  );
}