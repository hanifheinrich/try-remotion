import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import { colors } from '../styles';

const DATA = {
  alkes: {
    label: 'Sewa Alat',
    items: [
      { title: 'Tempat Tidur', desc: 'Merk GEA', price: 'Rp 1,000/hari', icon: '🛌' },
      { title: 'Oksigen 1 Kubik', desc: 'Merk GEA', price: 'Rp 1,000/hari', icon: '🧪' },
      { title: 'Oksigen 6 Kubik', desc: 'Merk GEA', price: 'Rp 1,000/hari', icon: '🧪' },
    ]
  },
  homecare: {
    label: 'Homecare',
    items: [
      { title: 'Visite Dokter', desc: 'RSIA Mutiara Bunda', price: 'Rp 1,000/hari', icon: '👨‍⚕️' },
      { title: 'Visite Perawat', desc: 'RSIA Mutiara Bunda', price: 'Rp 1,000/hari', icon: '👩‍⚕️' },
      { title: 'Perawat Shift', desc: 'RSIA Mutiara Bunda', price: 'Rp 1,000/hari', icon: '🏥' },
    ]
  },
  pendampingan: {
    label: 'Pendampingan',
    items: [
      { title: 'Medivac', desc: 'RSIA Mutiara Bunda', price: 'Rp 1,000/hari', icon: '🚑' },
      { title: 'Human Remains', desc: 'RSIA Mutiara Bunda', price: 'Rp 1,000/hari', icon: '⚰️' },
      { title: 'Perawat Pendamping', desc: 'RSIA Mutiara Bunda', price: 'Rp 1,000/hari', icon: '🤝' },
    ]
  }
};

export default function Scene6() {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const activeIndex = frame < 70 ? 0 : frame < 140 ? 1 : 2;
  const categories = Object.keys(DATA) as (keyof typeof DATA)[];
  const currentKey = categories[activeIndex];
  const frameOffset = frame % 70;

  const entrance = spring({ frame, fps, config: { damping: 15 } });

  return (
    <AbsoluteFill style={{ 
      backgroundColor: colors.bg, 
      justifyContent: 'center', 
      alignItems: 'center',
      fontFamily: 'Poppins, sans-serif' 
    }}>
      
      {/* 1. HEADLINE - Dibuat lebih dekat ke Jendela */}
      <div style={{ 
        marginBottom: 40, 
        textAlign: 'center', 
        opacity: entrance,
        transform: `translateY(${interpolate(entrance, [0, 1], [20, 0])}px)` 
      }}>
         <h2 style={{ fontSize: 60, fontWeight: 900, color: colors.text, margin: 0, letterSpacing: '-3px' }}>
           Layanan Medis <span style={{color: colors.primary}}>Terlengkap</span>
         </h2>
      </div>

      {/* 2. BROWSER WINDOW - Zoomed In (Lebar Hampir Full) */}
      <div style={{
        width: width - 40, // Menyisakan sedikit margin di kiri-kanan
        aspectRatio: '1.4', // Dibuat sedikit lebih tinggi agar grid produk lebih lega
        backgroundColor: 'white',
        borderRadius: '30px',
        boxShadow: '0 60px 120px rgba(0,0,0,0.15)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transform: `scale(${interpolate(entrance, [0, 1], [0.9, 1])})`,
        border: '1px solid #E2E8F0',
      }}>
        
        {/* BROWSER HEADER */}
        <div style={{ height: 50, backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center', padding: '0 20px', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#27C93F' }} />
          </div>
          <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '6px', height: 26, display: 'flex', alignItems: 'center', padding: '0 15px', fontSize: 12, color: '#94A3B8' }}>
            🔒 dampingi.id
          </div>
        </div>

        {/* WEB CONTENT */}
        <div style={{ flex: 1, display: 'flex' }}>
          {/* SIDEBAR - Lebih Lebar sedikit biar teks nggak kepotong */}
          <div style={{ width: '28%', borderRight: '1px solid #F1F5F9', padding: '20px' }}>
            <div style={{ fontWeight: 800, fontSize: 24, color: colors.primary, marginBottom: 20 }}>Dampingi.id</div>
            {categories.map((key, i) => (
              <div key={key} style={{
                padding: '15px 18px',
                borderRadius: '12px',
                fontSize: 18,
                fontWeight: 700,
                marginBottom: 10,
                backgroundColor: i === activeIndex ? colors.primary : 'transparent',
                color: i === activeIndex ? 'white' : colors.sub,
                transition: '0.3s'
              }}>
                {DATA[key].label}
              </div>
            ))}
          </div>

          {/* MAIN GRID */}
          <div style={{ flex: 1, padding: '25px', backgroundColor: '#F8FAFC' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
              {DATA[currentKey].items.slice(0, 4).map((item, idx) => (
                <div key={`${currentKey}-${idx}`} style={{
                  backgroundColor: 'white',
                  borderRadius: '18px',
                  padding: '12px',
                  border: '1px solid #E2E8F0',
                  transform: `scale(${spring({frame: frameOffset - (idx * 5), fps})})`,
                  opacity: spring({frame: frameOffset - (idx * 5), fps})
                }}>
                  <div style={{ height: 90, backgroundColor: '#F1F5F9', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, marginBottom: 10 }}>
                    {item.icon}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 16, color: colors.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</div>
                  <div style={{ fontSize: 11, color: colors.sub, margin: '2px 0 10px 0' }}>{item.price}</div>
                  <div style={{ backgroundColor: colors.primary, color: 'white', textAlign: 'center', padding: '8px', borderRadius: '8px', fontWeight: 700, fontSize: 12 }}>Pesan</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </AbsoluteFill>
  );
}