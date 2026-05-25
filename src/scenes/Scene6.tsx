import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Img,
  Easing,
} from 'remotion';
import { colors } from '../styles';

const BG = 'linear-gradient(155deg, #00A79D 0%, #0284C7 100%)';

const DATA = [
  {
    category: 'alkes',
    label: 'Sewa Alat Kesehatan',
    items: [
      { title: 'Tabung Oksigen Portable 1m³',   brand: 'GEA', price: 'Rp 75.000',  unit: '/ hari', img: 'https://dampingi.id/images/products/1778746314.webp' },
      { title: 'Tabung Oksigen 6 Kubik',         brand: 'GEA', price: 'Rp 125.000', unit: '/ hari', img: 'https://dampingi.id/images/products/1778746689.webp' },
      { title: 'Bed Pasien 3 Crank',             brand: 'GEA', price: 'Rp 18.000',  unit: '/ hari', img: 'https://dampingi.id/images/products/1778746732.webp' },
      { title: 'Pulse Oximeter Digital',         brand: 'GEA', price: 'Rp 10.000',  unit: '/ hari', img: 'https://dampingi.id/images/products/1778746746.webp' },
      { title: 'Nebulizer Terapi Pernapasan',    brand: 'GEA', price: 'Rp 10.000',  unit: '/ hari', img: 'https://dampingi.id/images/products/1778746756.webp' },
      { title: 'Patient Monitor Portable',       brand: 'GEA', price: 'Rp 22.000',  unit: '/ hari', img: 'https://dampingi.id/images/products/1778746986.webp' },
    ],
  },
  {
    category: 'homecare',
    label: 'Homecare',
    items: [
      { title: 'Homecare Per Jam',          brand: 'Dampingi.id', price: 'Rp 20.000',  unit: '', img: 'https://dampingi.id/images/products/1778747462.webp' },
      { title: 'Homecare Shift 5 Jam',      brand: 'Dampingi.id', price: 'Rp 110.000', unit: '', img: 'https://dampingi.id/images/products/1778747473.webp' },
      { title: 'Homecare Shift 12 Jam',     brand: 'Dampingi.id', price: 'Rp 208.000', unit: '', img: 'https://dampingi.id/images/products/1778747637.webp' },
      { title: 'Homecare Full Day 24 Jam',  brand: 'Dampingi.id', price: 'Rp 408.000', unit: '', img: 'https://dampingi.id/images/products/1778747645.webp' },
      { title: 'Home Visit Dokter Umum',    brand: 'Dampingi.id', price: 'Rp 200.000', unit: '', img: 'https://dampingi.id/images/products/1778747988.webp' },
      { title: 'Baby Care & Pijat Laktasi', brand: 'Dampingi.id', price: 'Rp 250.000', unit: '', img: 'https://dampingi.id/images/products/1778748530.webp' },
    ],
  },
  {
    category: 'pendampingan',
    label: 'Pendampingan',
    items: [
      { title: 'Perawatan Luka Ringan',  brand: 'Dampingi.id', price: 'Rp 80.000',  unit: '', img: 'https://dampingi.id/images/products/1778749318.webp' },
      { title: 'Perawatan Luka Sedang',  brand: 'Dampingi.id', price: 'Rp 120.000', unit: '', img: 'https://dampingi.id/images/products/1778749330.webp' },
      { title: 'Pemasangan Infus',       brand: 'Dampingi.id', price: 'Rp 75.000',  unit: '', img: 'https://dampingi.id/images/products/1778750177.webp' },
      { title: 'Pemasangan Kateter',     brand: 'Dampingi.id', price: 'Rp 120.000', unit: '', img: 'https://dampingi.id/images/products/1778750296.webp' },
      { title: 'Pemeriksaan Gula Darah', brand: 'Dampingi.id', price: 'Rp 25.000',  unit: '', img: 'https://dampingi.id/images/products/1778750208.webp' },
      { title: 'Medical Evacuation',     brand: 'Dampingi.id', price: 'Rp 500.000', unit: '', img: 'https://dampingi.id/images/products/1778748557.webp' },
    ],
  },
];


export default function Scene6() {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const activeIndex = frame < 70 ? 0 : frame < 140 ? 1 : 2;
  const frameOffset = frame % 70;
  const current     = DATA[activeIndex];
  const entrance    = spring({ frame, fps, config: { damping: 15 } });

  // Cursor animation: frame 172–210 (clicks "Sewa" button on middle card, row 1)
  const C = 172;
  const cursorOpacity = interpolate(frame, [C, C + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cursorX = interpolate(frame, [C, C + 20], [920, 622], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const cursorY = interpolate(frame, [C, C + 20], [640, 992], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const cursorPress = interpolate(frame, [C + 20, C + 23, C + 28], [1, 0.78, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rippleR   = interpolate(frame, [C + 20, C + 38], [0, 56], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rippleO   = interpolate(frame, [C + 20, C + 38], [0.55, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const btnGlow   = interpolate(frame, [C + 18, C + 22, C + 32], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{
      background: BG,
      justifyContent: 'center', alignItems: 'center',
      fontFamily: 'Poppins, sans-serif',
    }}>

      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -300, right: -300, width: 750, height: 750, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.07)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -250, left: -250, width: 650, height: 650, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />

      {/* BROWSER WINDOW */}
      <div style={{
        width: width - 40,
        backgroundColor: 'white',
        borderRadius: '24px',
        boxShadow: '0 40px 120px rgba(0,0,0,0.35)',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
        transform: `scale(${interpolate(entrance, [0, 1], [0.92, 1])})`,
        opacity: entrance,
        border: '1px solid rgba(255,255,255,0.3)',
      }}>

        {/* Browser chrome */}
        <div style={{ height: 44, backgroundColor: '#F8FAFC', display: 'flex', alignItems: 'center', padding: '0 16px', gap: '8px', borderBottom: '1px solid #E2E8F0' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            {['#FF5F56','#FFBD2E','#27C93F'].map(c => (
              <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: c }} />
            ))}
          </div>
          <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '8px', height: 28, display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: 13, color: '#94A3B8', border: '1px solid #E2E8F0' }}>
            🔒 dampingi.id
          </div>
        </div>

        {/* Navbar */}
        <div style={{ height: 60, backgroundColor: 'white', display: 'flex', alignItems: 'center', padding: '0 28px', gap: '22px', borderBottom: '1px solid #F1F5F9' }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: colors.primary, marginRight: 'auto' }}>Dampingi</div>
          {['Beranda','Layanan','Cek Pesanan','Kontak'].map(item => (
            <div key={item} style={{ fontSize: 13, color: '#64748B', fontWeight: 500 }}>{item}</div>
          ))}
          <div style={{ fontSize: 20 }}>🛒</div>
          <div style={{ backgroundColor: colors.primary, color: 'white', padding: '8px 18px', borderRadius: '8px', fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap' }}>
            Sewa Sekarang
          </div>
        </div>

        {/* Category tabs */}
        <div style={{ display: 'flex', padding: '12px 28px', gap: '8px', borderBottom: '1px solid #F1F5F9', backgroundColor: 'white' }}>
          {['Semua', ...DATA.map(d => d.label)].map((tab, i) => {
            const isActive = i > 0 && i - 1 === activeIndex;
            return (
              <div key={tab} style={{
                padding: '7px 16px', borderRadius: '100px',
                fontSize: 12, fontWeight: isActive ? 700 : 500,
                backgroundColor: isActive ? colors.primary : i === 0 ? '#F1F5F9' : 'white',
                color: isActive ? 'white' : '#64748B',
                border: `1px solid ${isActive ? colors.primary : '#E2E8F0'}`,
                whiteSpace: 'nowrap',
              }}>
                {tab}
              </div>
            );
          })}
        </div>

        {/* Product grid */}
        <div style={{ padding: '20px 28px 26px', backgroundColor: '#F8FAFC' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
            {current.items.map((item, idx) => {
              const cardSpr = spring({ frame: frameOffset - idx * 6, fps, config: { damping: 14 } });
              const isTarget = activeIndex === 2 && idx === 1;
              return (
                <div key={`${activeIndex}-${idx}`} style={{
                  backgroundColor: 'white', borderRadius: '14px',
                  border: '1px solid #E2E8F0', overflow: 'hidden',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  transform: `translateY(${interpolate(cardSpr, [0, 1], [24, 0])}px)`,
                  opacity: cardSpr,
                }}>
                  <div style={{ height: 100, backgroundColor: '#F1F5F9', overflow: 'hidden' }}>
                    <Img src={item.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '8px 10px 10px' }}>
                    <div style={{ fontSize: 9, color: '#94A3B8', marginBottom: 2 }}>{item.brand}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#0F172A', lineHeight: 1.3, marginBottom: 4 }}>{item.title}</div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: colors.primary, marginBottom: 8 }}>
                      {item.price}{' '}
                      <span style={{ fontSize: 9, fontWeight: 400, color: '#94A3B8' }}>{item.unit}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <div style={{ flex: 1, padding: '5px 0', border: `1.5px solid ${colors.primary}`, borderRadius: '6px', color: colors.primary, fontWeight: 700, fontSize: 10, textAlign: 'center' }}>Detail</div>
                      <div style={{
                        flex: 1, padding: '5px 0', borderRadius: '6px', color: 'white', fontWeight: 700, fontSize: 10, textAlign: 'center',
                        backgroundColor: isTarget ? `rgb(${Math.round(0 + btnGlow * 0)}, ${Math.round(167 - btnGlow * 30)}, ${Math.round(157 - btnGlow * 20)})` : colors.primary,
                        boxShadow: isTarget && btnGlow > 0 ? `0 0 ${btnGlow * 14}px ${colors.primary}` : 'none',
                        transform: `scale(${isTarget ? 1 + btnGlow * 0.06 : 1})`,
                      }}>Sewa</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cursor overlay */}
      <div style={{
        position: 'absolute', left: cursorX, top: cursorY,
        opacity: cursorOpacity, pointerEvents: 'none', zIndex: 50,
        transform: `scale(${cursorPress})`, transformOrigin: 'top left',
      }}>
        {/* Ripple on click */}
        <div style={{
          position: 'absolute',
          width: rippleR * 2, height: rippleR * 2,
          borderRadius: '50%',
          backgroundColor: colors.primary,
          left: -rippleR, top: -rippleR,
          opacity: rippleO,
        }} />
        {/* Persistent hover dot */}
        <div style={{
          position: 'absolute',
          width: 32, height: 32, borderRadius: '50%',
          backgroundColor: colors.primary,
          left: -4, top: -4,
          opacity: 0.35,
        }} />
        {/* Mouse cursor — dark fill + teal stroke + drop shadow */}
        <svg
          width="54" height="68"
          viewBox="0 0 28 36" fill="none"
          style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.55))' }}
        >
          <path d="M2 2L2 28L9 20L13 33L17 31L13 18L22 18L2 2Z"
            fill="#0F172A" stroke="#00A79D" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </div>
    </AbsoluteFill>
  );
}
