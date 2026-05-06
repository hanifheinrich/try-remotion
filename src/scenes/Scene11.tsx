import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

export default function Scene11() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 15 } });
  
  // Logic untuk memunculkan kartu ringkasan
  const cardEntrance = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  
  // Animasi bintang (muncul satu per satu)
  const stars = [0, 1, 2, 3, 4].map((i) => 
    spring({ frame: frame - (40 + i * 5), fps, config: { stiffness: 100 } })
  );

  return (
    <AbsoluteFill style={{ 
      backgroundColor: colors.bg, 
      fontFamily: 'Poppins, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 80px'
    }}>
      
      {/* 1. HEADLINE - Konsisten dengan branding Grant community */}
      <div style={{ 
        textAlign: 'center', 
        marginBottom: 80,
        opacity: entrance,
        transform: `translateY(${interpolate(entrance, [0, 1], [-30, 0])}px)`
      }}>
        <h1 style={{ 
          fontSize: 90, 
          fontWeight: 900, 
          color: colors.text, 
          lineHeight: 1, 
          margin: 0,
          letterSpacing: '-4px'
        }}>
          KELUARGA <span style={{color: colors.primary}}>TENANG</span>
        </h1>
        <p style={{ fontSize: 36, color: colors.sub, fontWeight: 500, marginTop: 15 }}>
          Layanan selesai dengan kasih sayang.
        </p>
      </div>

      {/* 2. SUMMARY CARD (Visualisasi Peace of Mind) */}
      <div style={{
        width: '100%',
        maxWidth: 750,
        backgroundColor: 'white',
        borderRadius: '45px',
        padding: '60px',
        boxShadow: '0 40px 80px rgba(0,0,0,0.08)',
        border: '1px solid #E2E8F0',
        transform: `scale(${cardEntrance})`,
        opacity: cardEntrance
      }}>
        <div style={{ textAlign: 'center' }}>
          {/* Status Label */}
          <div style={{ 
            display: 'inline-block', 
            backgroundColor: '#F0FDF4', 
            color: '#10B981', 
            padding: '10px 30px', 
            borderRadius: '100px', 
            fontWeight: 800, 
            fontSize: 24,
            marginBottom: 30
          }}>
            LAYANAN SELESAI
          </div>

          <h2 style={{ fontSize: 42, fontWeight: 800, color: colors.text, marginBottom: 10 }}>
            Terima Kasih, Dampingi.id!
          </h2>
          <p style={{ fontSize: 26, color: colors.sub, marginBottom: 40 }}>
            "Pendamping sangat sabar dan profesional."
          </p>

          {/* STAR RATING SYSTEM */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
            {stars.map((s, i) => (
              <div key={i} style={{ 
                fontSize: 70, 
                color: '#F59E0B', 
                transform: `scale(${s})`,
                opacity: s
              }}>
                ★
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. BACKGROUND ACCENT (Soft Wave) */}
      <svg
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          opacity: 0.1,
          zIndex: -1
        }}
        viewBox="0 0 1440 320"
      >
        <path
          fill={colors.primary}
          d="M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,112C672,107,768,149,864,165.3C960,181,1056,171,1152,149.3C1248,128,1344,96,1392,80L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>

    </AbsoluteFill>
  );
}