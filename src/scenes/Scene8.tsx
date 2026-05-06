import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import {colors} from '../styles';

export default function Scene8() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 15 } });
  
  // --- TIMING BARU ---
  // 1. Payment Channels (Tampil 0 - 50 frame)
  const channelsEntrance = spring({ frame: frame - 5, fps, config: { damping: 12 } });
  const channelsFadeOut = interpolate(frame, [45, 55], [1, 0], { extrapolateRight: 'clamp' });

  // 2. Loader Logic (Tampil 50 - 95 frame)
  const loaderRotate = interpolate(frame, [50, 95], [0, 720]); 
  const loaderOpacity = interpolate(frame, [50, 60, 90, 100], [0, 1, 1, 0]);

  // 3. Success Elements (Muncul mulai frame 100)
  // Dengan total 180 frame, pesan sukses akan terlihat selama 80 frame (~2.6 detik)
  const shieldPop = spring({ frame: frame - 100, fps, config: { damping: 12, stiffness: 100 } });
  const checkPop = spring({ frame: frame - 110, fps, config: { damping: 10, stiffness: 120 } });
  const cardMove = spring({ frame: frame - 120, fps, config: { damping: 15 } });
  // -------------------

  const paymentMethods = [
    { name: 'Gopay', color: '#00AA13' }, { name: 'OVO', color: '#4C2A86' },
    { name: 'Shopee', color: '#EE4D2D' }, { name: 'VA Bank', color: '#0066AE' },
    { name: 'QRIS', color: '#E11931' }, { name: 'LinkAja', color: '#E61F26' },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg, fontFamily: 'Poppins, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      
      <div style={{ textAlign: 'center', marginBottom: 60, opacity: entrance }}>
        <h1 style={{ fontSize: 85, fontWeight: 900, color: colors.text, margin: 0 }}>
          Pembayaran <span style={{color: colors.primary}}>Aman</span>
        </h1>
        <p style={{ fontSize: 36, color: colors.sub, fontWeight: 500 }}>Multi-channel & Terenkripsi Penuh</p>
      </div>

      <div style={{ width: 550, height: 1000, backgroundColor: '#1E293B', borderRadius: 80, padding: 20, boxShadow: '0 50px 100px rgba(0,0,0,0.1)', transform: `scale(${entrance})` }}>
        <div style={{ width: '100%', height: '100%', backgroundColor: 'white', borderRadius: 60, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          
          {/* GRID PEMBAYARAN */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', padding: '40px', opacity: channelsFadeOut, transform: `scale(${channelsEntrance})`, position: 'absolute' }}>
            {paymentMethods.map((pm, i) => (
              <div key={i} style={{ padding: '20px', border: `2px solid ${pm.color}22`, borderRadius: '20px', textAlign: 'center', fontWeight: 800, color: pm.color, fontSize: 22, backgroundColor: `${pm.color}08` }}>
                {pm.name}
              </div>
            ))}
          </div>

          {/* LOADER */}
          <div style={{ position: 'absolute', width: 100, height: 100, border: `8px solid #F1F5F9`, borderTop: `8px solid ${colors.primary}`, borderRadius: '50%', transform: `rotate(${loaderRotate}deg)`, opacity: loaderOpacity }} />

          {/* SUCCESS ELEMENTS */}
          <div style={{ opacity: shieldPop, transform: `scale(${shieldPop})`, marginBottom: 20 }}>
             <svg width="180" height="180" viewBox="0 0 24 24" fill="none" stroke={colors.primary} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill={`${colors.primary}11`}/>
             </svg>
          </div>

          <div style={{ position: 'absolute', fontSize: 120, opacity: checkPop, transform: `scale(${checkPop})`, color: '#10B981', zIndex: 10 }}>✓</div>

          {/* SUCCESS CARD - Sekarang muncul lebih awal */}
          <div style={{ position: 'absolute', bottom: 60, width: '85%', backgroundColor: '#F0FDF4', border: '2px solid #BBF7D0', borderRadius: 30, padding: '30px', transform: `translateY(${interpolate(cardMove, [0, 1], [300, 0])}px)`, opacity: cardMove, textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#166534' }}>Pembayaran Diterima</div>
            <div style={{ fontSize: 18, color: '#16a34a' }}>Pesanan Anda segera diproses</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}