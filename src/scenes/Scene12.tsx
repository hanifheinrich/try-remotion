import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import { colors } from '../styles';

export default function Scene12() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. TIMELINE ANIMASI (Sequential)
  const entrance = spring({ frame, fps, config: { damping: 15 } });
  
  // Animasi Ikon (0 - 50 frame)
  const drawHeart = spring({ frame: frame - 10, fps, config: { damping: 14, stiffness: 100 } });
  const popCross = spring({ frame: frame - 35, fps, config: { damping: 12, stiffness: 120 } });

  // Animasi Ketikan "Dampingi.id" (40 - 75 frame)
  const fullText = "Dampingi.id";
  const charsShown = Math.floor(interpolate(frame, [45, 75], [0, fullText.length], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }));
  const currentText = fullText.substring(0, charsShown);
  const cursorOpacity = Math.floor(frame / 10) % 2 === 0 ? 1 : 0;

  // Reveal CTA (Setelah brand muncul sempurna)
  const revealCTA = spring({ frame: frame - 85, fps, config: { damping: 15 } });
  const pulse = Math.sin(frame / 12) * 0.04; // Efek denyut pada tombol

  return (
    <AbsoluteFill style={{ 
      backgroundColor: 'white', 
      justifyContent: 'center', 
      alignItems: 'center',
      fontFamily: 'Poppins, sans-serif'
    }}>
      
      <div style={{ textAlign: 'center', zIndex: 10 }}>
        
        {/* LOGO & BRAND SECTION */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: '30px',
          marginBottom: 80
        }}>
          {/* SVG ICON - Akurasi Logo */}
          <div style={{ transform: `scale(${interpolate(drawHeart, [0, 1], [0.85, 1])})` }}>
            <svg width="180" height="180" viewBox="0 0 200 200" style={{ overflow: 'visible' }}>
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
              <g style={{ opacity: popCross, transform: `scale(${popCross})`, transformOrigin: '100px 92px' }}>
                {/* Plus dengan Volume sesuai permintaan */}
                <rect x="90" y="60" width="20" height="64" rx="10" fill={colors.primary} />
                <rect x="68" y="82" width="64" height="20" rx="10" fill={colors.primary} />
              </g>
            </svg>
          </div>

          {/* BRAND TYPING EFFECT */}
          <div style={{
            fontSize: 110,
            fontWeight: 600,
            color: colors.primary,
            letterSpacing: '-4px',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center'
          }}>
            {currentText}
            {frame < 85 && (
              <div style={{ 
                width: 6, 
                height: 80, 
                backgroundColor: colors.primary, 
                marginLeft: 8,
                opacity: cursorOpacity 
              }} />
            )}
          </div>
        </div>

        {/* CALL TO ACTION SECTION */}
        <div style={{
          opacity: revealCTA,
          transform: `translateY(${interpolate(revealCTA, [0, 1], [40, 0])}px)`
        }}>
          <h3 style={{ 
            fontSize: 40, 
            fontWeight: 700, 
            color: colors.sub, 
            marginBottom: 50,
            letterSpacing: '1px'
          }}>
            PENANGANAN TEPAT & CEPAT
          </h3>

          {/* CONTACT BUTTON */}
          <div style={{
            display: 'inline-block',
            padding: '30px 80px',
            backgroundColor: colors.text,
            borderRadius: '25px',
            color: 'white',
            fontSize: 42,
            fontWeight: 800,
            boxShadow: '0 30px 60px rgba(15,23,42,0.25)',
            transform: `scale(${1 + pulse})`,
          }}>
            HUBUNGI SEKARANG
          </div>

          {/* WEBSITE URL */}
          <div style={{ 
            marginTop: 50, 
            fontSize: 34, 
            fontWeight: 700, 
            color: colors.primary, 
            letterSpacing: '2px' 
          }}>
             www.dampingi.id
          </div>
        </div>

      </div>

      {/* FINAL BACKGROUND ACCENT */}
      <div style={{
        position: 'absolute',
        bottom: -200,
        width: '100%',
        height: '50%',
        background: `radial-gradient(circle, ${colors.primary}08 0%, transparent 70%)`,
        zIndex: -1
      }} />

    </AbsoluteFill>
  );
}