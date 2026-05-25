import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { colors } from '../styles';

const BG = 'linear-gradient(155deg, #00A79D 0%, #0284C7 100%)';

const FIELDS = [
  { label: 'Pilih Layanan',      value: 'Homecare Shift 12 Jam' },
  { label: 'Lokasi Pengiriman',  value: 'Kota Padang, Sumatera Barat' },
  { label: 'Durasi',             value: '3 Hari' },
];

export default function Scene7() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 15, stiffness: 80 } });
  const field1   = spring({ frame: frame - 28, fps, config: { stiffness: 100, damping: 14 } });
  const field2   = spring({ frame: frame - 52, fps, config: { stiffness: 100, damping: 14 } });
  const field3   = spring({ frame: frame - 76, fps, config: { stiffness: 100, damping: 14 } });
  const btnPop   = spring({ frame: frame - 108, fps, config: { damping: 12, stiffness: 120 } });
  const fields   = [field1, field2, field3];

  return (
    <AbsoluteFill style={{
      background: BG,
      fontFamily: 'Poppins, sans-serif',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
    }}>

      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -300, right: -300, width: 750, height: 750, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.07)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -250, left: -250, width: 650, height: 650, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{
        textAlign: 'center', marginBottom: 52,
        opacity: entrance,
        transform: `translateY(${interpolate(entrance, [0, 1], [28, 0])}px)`,
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          backgroundColor: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
          borderRadius: 100, padding: '8px 24px', marginBottom: 20,
        }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'white' }} />
          <span style={{ fontSize: 26, fontWeight: 600, color: 'white' }}>Pesan dalam hitungan menit</span>
        </div>
        <h1 style={{ fontSize: 88, fontWeight: 900, color: 'white', margin: 0, letterSpacing: '-3px', lineHeight: 1, textShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
          Pesan <span style={{ color: 'rgba(255,255,255,0.75)' }}>Tanpa Ribet</span>
        </h1>
        <p style={{ fontSize: 30, color: 'rgba(255,255,255,0.7)', fontWeight: 500, marginTop: 10 }}>
          Isi 3 data singkat, langsung diproses
        </p>
      </div>

      {/* Phone mockup */}
      <div style={{
        width: 520, height: 920,
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 72, padding: 16,
        boxShadow: '0 60px 120px rgba(0,0,0,0.30)',
        border: '1px solid rgba(255,255,255,0.25)',
        transform: `scale(${entrance})`,
      }}>
        <div style={{
          width: '100%', height: '100%',
          backgroundColor: 'white', borderRadius: 58,
          padding: '36px 36px 40px',
          display: 'flex', flexDirection: 'column', gap: 20,
          overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, color: '#CBD5E1' }}>
            <span>9:41</span><span>📶 🔋</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${colors.primary}, #0284C7)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 21C12 21 4 15 4 9a8 8 0 0116 0c0 6-8 12-8 12z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="12" cy="9" r="2.5" fill="white" />
              </svg>
            </div>
            <span style={{ fontSize: 24, fontWeight: 800, color: colors.text }}>Detail Pesanan</span>
          </div>

          {FIELDS.map((f, i) => (
            <div key={i} style={{
              opacity: fields[i],
              transform: `translateY(${interpolate(fields[i], [0, 1], [14, 0])}px)`,
            }}>
              <div style={{ fontSize: 17, fontWeight: 600, color: colors.sub, marginBottom: 8 }}>{f.label}</div>
              <div style={{
                width: '100%', padding: '18px 22px',
                backgroundColor: fields[i] > 0.5 ? `${colors.primary}08` : '#F8FAFC',
                borderRadius: 16,
                border: `2px solid ${fields[i] > 0.5 ? colors.primary : '#E2E8F0'}`,
                fontSize: 22, fontWeight: 700, color: colors.text,
                minHeight: 64, display: 'flex', alignItems: 'center',
              }}>
                {fields[i] > 0.75 ? f.value : ''}
              </div>
            </div>
          ))}

          <div style={{
            marginTop: 'auto', padding: '24px',
            background: `linear-gradient(135deg, ${colors.primary}, #0284C7)`,
            borderRadius: 18, color: 'white', textAlign: 'center',
            fontSize: 26, fontWeight: 800,
            boxShadow: `0 16px 40px ${colors.primary}55`,
            transform: `scale(${btnPop})`, opacity: btnPop,
          }}>
            Konfirmasi Pesanan
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
