import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import { colors } from '../styles';

export default function Scene5() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. TRANSISI GLOBAL (Smooth Entrance)
  // Menangani transisi masuknya seluruh scene
  const globalEntrance = spring({ 
    frame, 
    fps, 
    config: { damping: 20, stiffness: 60 } 
  });

  const sceneOpacity = interpolate(globalEntrance, [0, 1], [0, 1]);
  const sceneSlide = interpolate(globalEntrance, [0, 1], [40, 0]); // Bergeser dari bawah ke atas

  // 2. INTERNAL ANIMATIONS (Logo & Text)
  // Kita beri sedikit delay (frame - 15) agar transisi global selesai dulu sedikit
  const drawHeart = spring({ 
    frame: frame - 15, 
    fps, 
    config: { damping: 14, stiffness: 100 } 
  });
  
  const popCross = spring({ 
    frame: frame - 45, 
    fps, 
    config: { damping: 12, stiffness: 120 } 
  });
  
  const textReveal = spring({ 
    frame: frame - 65, 
    fps, 
    config: { damping: 15 } 
  });

  return (
    <AbsoluteFill style={{ 
      backgroundColor: 'white', 
      justifyContent: 'center', 
      alignItems: 'center',
      fontFamily: 'Poppins, sans-serif',
      zIndex: 100,
      opacity: sceneOpacity, // Smooth fade-in
    }}>
      
      {/* Wrapper untuk efek Slide-up */}
      <div style={{ 
        textAlign: 'center',
        transform: `translateY(${sceneSlide}px)`,
        width: '100%'
      }}>
        
        {/* HEADLINE: Kini, ada solusi pasti... */}
        <h2 style={{ 
          fontSize: 48, 
          color: colors.sub, 
          fontWeight: 600, 
          marginBottom: 60,
          opacity: globalEntrance,
        }}>
          Kini, ada solusi pasti...
        </h2>

        {/* LOGO AREA */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: '35px' 
        }}>
          {/* SVG ICON */}
          <div style={{ 
            transform: `scale(${interpolate(drawHeart, [0, 1], [0.8, 1])})`,
            opacity: drawHeart
          }}>
            <svg width="220" height="220" viewBox="0 0 200 200" style={{ overflow: 'visible' }}>
              <path
                d="M100 178 C 100 178 186 128 186 74 C 186 38 148 22 118 44 C 108 51 100 64 100 64 C 100 64 92 51 82 44 C 52 22 14 38 14 74 C 14 128 100 178 100 178 Z"
                fill="none"
                stroke={colors.primary}
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="650"
                strokeDashoffset={650 * (1 - drawHeart)}
              />
              <g style={{ 
                opacity: popCross, 
                transform: `scale(${popCross})`, 
                transformOrigin: '100px 92px' 
              }}>
                <rect x="90" y="60" width="20" height="64" rx="10" fill={colors.primary} />
                <rect x="68" y="82" width="64" height="20" rx="10" fill={colors.primary} />
              </g>
            </svg>
          </div>

          {/* WORDMARK TEXT */}
          <div style={{
            fontSize: 130,
            fontWeight: 500,
            color: colors.primary,
            letterSpacing: '-4px',
            opacity: textReveal,
            transform: `translateX(${interpolate(textReveal, [0, 1], [-30, 0])}px)`,
            whiteSpace: 'nowrap'
          }}>
            Dampingi.id
          </div>
        </div>

        {/* TAGLINE BADGE */}
        <div style={{
          marginTop: 80,
          padding: '25px 60px',
          backgroundColor: '#1E293B',
          borderRadius: 25,
          color: 'white',
          fontSize: 32,
          fontWeight: 700,
          opacity: textReveal,
          transform: `translateY(${interpolate(textReveal, [0, 1], [30, 0])}px)`,
          boxShadow: '0 20px 50px rgba(0,0,0,0.1)'
        }}>
          Pendampingan Medis Profesional di Rumah Anda
        </div>
      </div>

    </AbsoluteFill>
  );
}