import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

export default function Scene7() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. TRANSISI GLOBAL (Entrance & Exit)
  const entrance = spring({ 
    frame, 
    fps, 
    config: { damping: 15 } 
  });

  // Exit digeser ke frame 125 sampai 140
  const exit = interpolate(
    frame, 
    [125, 140], 
    [1, 0], 
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const slideUp = interpolate(entrance, [0, 1], [50, 0]);

  // 2. LOGIC PENGISIAN FORM (Jeda lebih luwes)
  const field1 = spring({ frame: frame - 30, fps, config: { stiffness: 100 } });
  const field2 = spring({ frame: frame - 55, fps, config: { stiffness: 100 } });
  const field3 = spring({ frame: frame - 80, fps, config: { stiffness: 100 } });
  const buttonPop = spring({ frame: frame - 110, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ 
      backgroundColor: 'white', 
      fontFamily: 'Poppins, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: exit, 
      zIndex: 100
    }}>
      
      <div style={{
        transform: `translateY(${slideUp}px)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%'
      }}>
        
        {/* HEADER TEKS */}
        <div style={{
          textAlign: 'center',
          marginBottom: 60,
          opacity: entrance,
        }}>
          <h1 style={{ fontSize: 85, fontWeight: 900, color: colors.text, margin: 0 }}>
            Pesan <span style={{color: colors.primary}}>Tanpa Ribet</span>
          </h1>
          <p style={{ fontSize: 36, color: colors.sub, fontWeight: 500 }}>Isi data singkat, langsung diproses</p>
        </div>

        {/* SMARTPHONE MOCKUP */}
        <div style={{
          width: 500,
          height: 900,
          backgroundColor: '#1E293B',
          borderRadius: 70,
          padding: 18,
          boxShadow: '0 50px 100px rgba(0,0,0,0.12)',
          transform: `scale(${entrance})`,
          position: 'relative'
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'white',
            borderRadius: 55,
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '25px'
          }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: colors.text, marginBottom: 5 }}>Detail Pesanan</div>

            {/* Form Fields - Animated Filling */}
            {[
              { label: 'Pilih Layanan', val: 'Sewa Kursi Roda', spr: field1 },
              { label: 'Lokasi Pengantaran', val: 'Kota Padang', spr: field2 },
              { label: 'Durasi', val: '7 Hari', spr: field3 },
            ].map((item, i) => (
              <div key={i} style={{ 
                opacity: item.spr, 
                transform: `translateY(${interpolate(item.spr, [0, 1], [15, 0])}px)` 
              }}>
                <div style={{ fontSize: 18, color: colors.sub, marginBottom: 8 }}>{item.label}</div>
                <div style={{ 
                  width: '100%', 
                  padding: '20px 25px', 
                  backgroundColor: '#F8FAFC', 
                  borderRadius: 18,
                  border: `2px solid ${item.spr > 0.5 ? colors.primary : '#F1F5F9'}`,
                  fontSize: 24,
                  fontWeight: 600,
                  color: colors.text,
                  height: 75,
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  {item.spr > 0.8 ? item.val : ''}
                </div>
              </div>
            ))}

            {/* Tombol Konfirmasi */}
            <div style={{
              marginTop: 'auto',
              width: '100%',
              padding: '25px',
              backgroundColor: colors.primary,
              borderRadius: 20,
              color: 'white',
              textAlign: 'center',
              fontSize: 28,
              fontWeight: 800,
              transform: `scale(${buttonPop})`,
              opacity: buttonPop,
              boxShadow: `0 20px 40px ${colors.primary}44`
            }}>
              Konfirmasi Pesanan
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}