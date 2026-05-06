import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import { colors } from '../styles';

export default function Scene4() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Logic Animasi
  const entrance = spring({ frame, fps, config: { damping: 15 } });
  const exit = interpolate(frame, [75, 90], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  
  // Jam berputar (simbol waktu terbuang)
  const rotation = interpolate(frame, [0, 90], [0, 720]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#E2E8F0', // Abu-abu pucat (Vibe lelah)
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Poppins, sans-serif',
        opacity: exit,
      }}
    >
      <div style={{
        transform: `scale(${interpolate(entrance, [0, 1], [0.9, 1])})`,
        textAlign: 'center',
        padding: '0 80px'
      }}>
        
        {/* Visual: Jam yang Berputar Cepat */}
        <div style={{
          width: 280,
          height: 280,
          border: `10px solid ${colors.text}`,
          borderRadius: '50%',
          margin: '0 auto 50px',
          position: 'relative',
          opacity: 0.8
        }}>
          {/* Jarum Jam */}
          <div style={{
            position: 'absolute',
            width: 8,
            height: 100,
            backgroundColor: colors.text,
            bottom: '50%',
            left: 'calc(50% - 4px)',
            transformOrigin: 'bottom',
            transform: `rotate(${rotation}deg)`,
            borderRadius: 4
          }} />
          <div style={{
            position: 'absolute',
            width: 6,
            height: 130,
            backgroundColor: colors.primary,
            bottom: '50%',
            left: 'calc(50% - 3px)',
            transformOrigin: 'bottom',
            transform: `rotate(${rotation * 0.1}deg)`,
            borderRadius: 3
          }} />
        </div>

        {/* Headline Lelah */}
        <h2 style={{ 
          fontSize: 50, 
          color: colors.sub, 
          fontWeight: 600, 
          margin: 0,
          letterSpacing: '-1px' 
        }}>
          Muter-muter cari layanan...
        </h2>
        <h1 style={{ 
          fontSize: 100, 
          fontWeight: 900, 
          color: colors.text, 
          lineHeight: 1,
          margin: '10px 0',
          letterSpacing: '-4px'
        }}>
          WAKTU & TENAGA <br/>
          <span style={{ color: '#E11D48' }}>TERKURAS.</span>
        </h1>

        {/* Sub-teks Layanan Baru */}
        <div style={{
          marginTop: 40,
          fontSize: 32,
          color: colors.sub,
          fontWeight: 500,
          opacity: interpolate(frame, [30, 50], [0, 1])
        }}>
          Cari alat, perawat, sampai urus perizinan <br/> 
          <strong>habisin waktu seharian.</strong>
        </div>
      </div>

      {/* Battery Low Icon (Aksen Tambahan) */}
      <div style={{
        position: 'absolute',
        bottom: 100,
        right: 100,
        width: 120,
        height: 60,
        border: '4px solid #EF4444',
        borderRadius: 10,
        padding: 5,
        opacity: interpolate(frame, [40, 60], [0, 0.5])
      }}>
        <div style={{ 
          width: '20%', 
          height: '100%', 
          backgroundColor: '#EF4444',
          animation: frame % 20 < 10 ? 'none' : 'opacity 0s' // Blinking effect
        }} />
      </div>
    </AbsoluteFill>
  );
}