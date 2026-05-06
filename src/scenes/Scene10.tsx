import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

export default function Scene10() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 15 } });
  
  // Logic untuk memunculkan list item satu per satu
  const item1 = spring({ frame: frame - 20, fps, config: { damping: 12 } });
  const item2 = spring({ frame: frame - 35, fps, config: { damping: 12 } });
  const item3 = spring({ frame: frame - 50, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ 
      backgroundColor: '#F8FAFC', 
      fontFamily: 'Poppins, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 60px'
    }}>
      
      {/* 1. ICON UTAMA: Perisai dengan Hati (Simbol Perlindungan & Kasih Sayang) */}
      <div style={{
        width: 220,
        height: 220,
        backgroundColor: colors.primary,
        borderRadius: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 60,
        boxShadow: `0 30px 60px ${colors.primary}33`,
        transform: `scale(${entrance}) rotate(${interpolate(entrance, [0, 1], [-10, 0])}deg)`,
        opacity: entrance
      }}>
        <svg width="120" height="120" viewBox="0 0 24 24" fill="white">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.5h3l-4 4.5v-3H8l4-4.5v3z"/>
        </svg>
      </div>

      {/* 2. HEADLINE */}
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <h1 style={{ 
          fontSize: 100, 
          fontWeight: 900, 
          color: colors.text, 
          lineHeight: 1, 
          margin: 0,
          letterSpacing: '-4px'
        }}>
          PENANGANAN <br/>
          <span style={{color: colors.primary}}>TERSTANDAR</span>
        </h1>
      </div>

      {/* 3. CHECKLIST BOX (Simulasi Profesionalisme) */}
      <div style={{
        width: '100%',
        maxWidth: 700,
        backgroundColor: 'white',
        borderRadius: '40px',
        padding: '50px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.05)',
        border: '1px solid #E2E8F0'
      }}>
        {/* Item 1 */}
        <CheckItem 
          label="Tenaga Medis Terverifikasi" 
          progress={item1} 
        />
        {/* Item 2 */}
        <CheckItem 
          label="SOP Klinis yang Ketat" 
          progress={item2} 
          style={{marginTop: 30}}
        />
        {/* Item 3 */}
        <CheckItem 
          label="Laporan Kondisi Real-time" 
          progress={item3} 
          style={{marginTop: 30}}
        />
      </div>

      {/* 4. FOOTER QUOTE */}
      <p style={{
        marginTop: 60,
        fontSize: 36,
        color: colors.sub,
        fontWeight: 500,
        opacity: interpolate(frame, [60, 80], [0, 1])
      }}>
        Pasien tenang, keluarga senang.
      </p>

    </AbsoluteFill>
  );
}

// Sub-komponen untuk Checklist
const CheckItem = ({ label, progress, style }: any) => {
  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '25px', 
      opacity: progress,
      transform: `translateX(${interpolate(progress, [0, 1], [-30, 0])}px)`,
      ...style 
    }}>
      <div style={{
        width: 50,
        height: 50,
        borderRadius: '50%',
        backgroundColor: progress > 0.8 ? '#10B981' : '#F1F5F9',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: 30,
        transition: 'background-color 0.3s'
      }}>
        ✓
      </div>
      <span style={{ 
        fontSize: 38, 
        fontWeight: 700, 
        color: colors.text,
        letterSpacing: '-1px'
      }}>{label}</span>
    </div>
  );
};