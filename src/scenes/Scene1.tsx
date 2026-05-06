import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import { colors } from '../styles';

// Komponen Word dengan Overshoot Physics
const Word = ({ children, delay }: { children: string; delay: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Rahasia "startup feel": mass ringan (0.5) dan damping rendah (12)
  const spr = spring({
    frame: frame - delay,
    fps,
    config: { mass: 0.5, damping: 12, stiffness: 100 },
  });

  return (
    <span
      style={{
        display: 'inline-block',
        opacity: spr,
        // Animasi dari bawah ke atas dengan efek membal (overshoot)
        transform: `translateY(${interpolate(spr, [0, 1], [60, 0])}px) scale(${interpolate(spr, [0, 1], [0.8, 1])})`,
        marginRight: '20px',
      }}
    >
      {children}
    </span>
  );
};

export default function Scene1() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Progress Bar di pojok kiri atas (detail kecil standar SaaS)
  const progress = spring({ frame, fps, config: { stiffness: 40 } });

  return (
    <AbsoluteFill 
      style={{ 
        backgroundColor: colors.bg, 
        padding: '120px 80px', 
        fontFamily: 'Poppins, sans-serif' 
      }}
    >
      {/* Background Decor: Floating Medical Icons */}
      {[...Array(6)].map((_, i) => (
        <div 
          key={i} 
          style={{
            position: 'absolute',
            top: `${(i * 18)}%`,
            left: i % 2 === 0 ? '8%' : '88%',
            fontSize: 70,
            color: colors.primary,
            opacity: 0.12,
            fontWeight: '900',
            // Rotasi perlahan untuk kesan dinamis
            transform: `rotate(${frame * 0.3}deg) translateY(${Math.sin(frame/15 + i) * 15}px)`
          }}
        >
          +
        </div>
      ))}

      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
        {/* Accent Bar - Anchor Left */}
        <div style={{
          width: 140,
          height: 14,
          backgroundColor: colors.primary,
          borderRadius: 7,
          marginBottom: 45,
          transform: `scaleX(${progress})`,
          transformOrigin: 'left'
        }} />

        {/* Headline: Tight Leading & Tracking */}
        <h1 style={{
          fontSize: 125,
          fontWeight: 800, // Poppins ExtraBold
          color: colors.text,
          lineHeight: 0.95,
          margin: 0,
          letterSpacing: '-4px', // Rapat biar tegas
        }}>
          <Word delay={0}>Kondisi</Word> <br/>
          <span style={{ color: colors.primary }}>
            <Word delay={12}>darurat</Word>
          </span> <br/>
          <Word delay={24}>datang</Word>
          <Word delay={34}>tanpa</Word> <br/>
          <Word delay={44}>rencana</Word>
        </h1>
      </div>
    </AbsoluteFill>
  );
}