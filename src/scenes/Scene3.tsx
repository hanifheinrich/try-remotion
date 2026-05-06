import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

export default function Scene3() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Logic Animasi
  const entrance = spring({ frame, fps, config: { damping: 15 } });
  
  // Efek Zoom-in pelan (Ken Burns Effect)
  const zoom = interpolate(frame, [0, 90], [1, 1.15]);
  
  // Efek Flicker Lampu Neon yang rusak
  const flicker = Math.random() > 0.92 ? 0.4 : 1;
  
  // Animasi Keluar (Fade Out)
  const exit = interpolate(frame, [75, 90], [1, 0], { 
    extrapolateLeft: 'clamp', 
    extrapolateRight: 'clamp' 
  });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle, #1E293B 0%, #020617 90%)',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Poppins, sans-serif',
        opacity: exit,
        overflow: 'hidden',
      }}
    >
      {/* Background Decorative Elements: Blur Ambient */}
      <div style={{
        position: 'absolute',
        width: 600,
        height: 600,
        borderRadius: '50%',
        background: 'rgba(248, 113, 113, 0.05)',
        filter: 'blur(100px)',
        transform: `scale(${zoom})`,
      }} />

      <div style={{ 
        textAlign: 'center', 
        transform: `scale(${zoom})`,
        zIndex: 10 
      }}>
        
        {/* TEXT 1: OUTLINE ONLY (Hollow Hope) */}
        <div style={{
          fontSize: 180,
          fontWeight: 900,
          WebkitTextStroke: '3px #F87171',
          color: 'transparent',
          lineHeight: 0.8,
          letterSpacing: '-8px',
          opacity: entrance,
          transform: `translateY(${interpolate(entrance, [0, 1], [50, 0])}px)`
        }}>
          TUTUP
        </div>

        {/* TEXT 2: SOLID & FLICKERING */}
        <div style={{
          marginTop: -50,
          fontSize: 180,
          fontWeight: 900,
          color: '#F87171',
          letterSpacing: '-8px',
          opacity: flicker * entrance.valueOf(),
          textShadow: '0 0 40px rgba(248, 113, 113, 0.6)',
        }}>
          TUTUP
        </div>

        {/* NARRATIVE TEXT */}
        <div style={{
          marginTop: 60,
          opacity: interpolate(frame, [30, 50], [0, 1]),
        }}>
          <h2 style={{ 
            fontSize: 45, 
            color: 'white', 
            fontWeight: 700, 
            margin: 0,
            letterSpacing: '-1px'
          }}>
            Sudah Malam,
          </h2>
          <p style={{
            fontSize: 32,
            color: '#64748B',
            marginTop: 10,
            fontWeight: 400
          }}>
            Pintu darurat seolah terkunci.
          </p>
        </div>
      </div>

      {/* Grainy Noise Overlay (Optional: Menambah kesan cinematic) */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.03,
        pointerEvents: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} />
    </AbsoluteFill>
  );
}