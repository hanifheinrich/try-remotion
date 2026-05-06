import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

export default function Scene9() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 15 } });
  
  // Logic untuk memunculkan profil tenaga medis
  const profilePop = spring({ frame: frame - 20, fps, config: { damping: 12 } });
  const statusFade = interpolate(frame, [50, 70], [0, 1]);

  return (
    <AbsoluteFill style={{ 
      backgroundColor: colors.bg, 
      fontFamily: 'Poppins, sans-serif',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      
      {/* 1. HEADLINE */}
      <div style={{ 
        position: 'absolute', 
        top: 100, 
        textAlign: 'center', 
        opacity: entrance,
        transform: `translateY(${interpolate(entrance, [0, 1], [-20, 0])}px)`
      }}>
         <h2 style={{ fontSize: 60, fontWeight: 900, color: colors.text, margin: 0, letterSpacing: '-3px' }}>
           Pendampingan <span style={{color: colors.primary}}>Profesional</span>
         </h2>
         <p style={{ fontSize: 28, color: colors.sub, fontWeight: 500, marginTop: 10 }}>Langsung hadir di depan pintu Anda</p>
      </div>

      {/* 2. PHONE MOCKUP */}
      <div style={{
        width: 600,
        height: 1100,
        backgroundColor: '#1E293B',
        borderRadius: 80,
        padding: 15,
        boxShadow: '0 50px 100px rgba(0,0,0,0.1)',
        transform: `scale(${entrance})`,
        position: 'relative',
        marginTop: 100
      }}>
        
        <div style={{
          width: '100%',
          height: '100%',
          backgroundColor: 'white',
          borderRadius: 65,
          padding: '40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          {/* Status Bar App */}
          <div style={{ width: '100%', height: 30, display: 'flex', justifyContent: 'space-between', color: '#CBD5E1', marginBottom: 60 }}>
            <span>9:41</span>
            <span>📶 🔋</span>
          </div>

          {/* CHECKMARK ASSIGNED */}
          <div style={{
            width: 120,
            height: 120,
            backgroundColor: '#F0FDF4',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#10B981',
            fontSize: 60,
            marginBottom: 40,
            transform: `scale(${profilePop})`,
            opacity: profilePop
          }}>
            ✓
          </div>

          <h3 style={{ fontSize: 32, fontWeight: 800, color: colors.text, margin: '0 0 10px 0', textAlign: 'center' }}>
            Tenaga Medis Ditugaskan
          </h3>

          {/* PROFILE CARD */}
          <div style={{
            width: '100%',
            backgroundColor: '#F8FAFC',
            borderRadius: '30px',
            padding: '30px',
            border: '1px solid #E2E8F0',
            marginTop: 40,
            transform: `translateY(${interpolate(profilePop, [0, 1], [40, 0])}px)`,
            opacity: profilePop
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
              {/* Avatar Placeholder */}
              <div style={{ 
                width: 100, 
                height: 100, 
                borderRadius: '50%', 
                backgroundColor: colors.primary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 50
              }}>👩‍⚕️</div>
              
              <div>
                <div style={{ fontSize: 24, fontWeight: 800, color: colors.text }}>Siska Rahayu, S.Kep</div>
                <div style={{ fontSize: 18, color: colors.sub }}>Perawat Homecare</div>
                <div style={{ fontSize: 18, color: colors.primary, fontWeight: 700, marginTop: 5 }}>⭐⭐⭐⭐⭐ (4.9)</div>
              </div>
            </div>
          </div>

          {/* STATUS FOOTER */}
          <div style={{ 
            marginTop: 'auto', 
            width: '100%', 
            padding: '20px', 
            backgroundColor: colors.primary, 
            borderRadius: '20px',
            color: 'white',
            textAlign: 'center',
            fontWeight: 800,
            fontSize: 22,
            opacity: statusFade
          }}>
            SEDANG MENUJU LOKASI
          </div>
        </div>
      </div>

      {/* 3. TRUST ICON (House + Heart) */}
      <div style={{
        position: 'absolute',
        bottom: 60,
        display: 'flex',
        alignItems: 'center',
        gap: 15,
        opacity: profilePop
      }}>
         <span style={{ fontSize: 40 }}>🏠</span>
         <span style={{ fontSize: 24, fontWeight: 600, color: colors.sub }}>Perawatan Medis Berkualitas di Rumah</span>
      </div>

    </AbsoluteFill>
  );
}