import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { colors } from '../styles';

const BG = 'linear-gradient(155deg, #00A79D 0%, #0284C7 100%)';

const METHODS = [
  { name: 'GoPay',    color: '#00AA13' },
  { name: 'OVO',      color: '#4C2A86' },
  { name: 'QRIS',     color: '#E11931' },
  { name: 'VA Bank',  color: '#0066AE' },
  { name: 'LinkAja',  color: '#E61F26' },
  { name: 'WhatsApp', color: '#25D366' },
];

export default function Scene8() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance       = spring({ frame, fps, config: { damping: 15, stiffness: 80 } });
  const methodsIn      = spring({ frame: frame - 5, fps, config: { damping: 12 } });
  const methodsFadeOut = interpolate(frame, [46, 58], [1, 0], { extrapolateRight: 'clamp' });
  const loaderRot      = interpolate(frame, [52, 96], [0, 720]);
  const loaderOpacity  = interpolate(frame, [52, 62, 92, 102], [0, 1, 1, 0]);
  const shieldPop      = spring({ frame: frame - 100, fps, config: { damping: 12, stiffness: 100 } });
  const checkPop       = spring({ frame: frame - 112, fps, config: { damping: 10, stiffness: 120 } });
  const cardSlide      = spring({ frame: frame - 122, fps, config: { damping: 15 } });

  return (
    <AbsoluteFill style={{
      background: BG,
      fontFamily: 'Poppins, sans-serif',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
    }}>

      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -300, left: -300, width: 750, height: 750, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.07)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -250, right: -250, width: 650, height: 650, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{
        textAlign: 'center', marginBottom: 48,
        opacity: entrance,
        transform: `translateY(${interpolate(entrance, [0, 1], [28, 0])}px)`,
      }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, backgroundColor: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 100, padding: '8px 24px', marginBottom: 18 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'white' }} />
          <span style={{ fontSize: 26, fontWeight: 600, color: 'white' }}>Transaksi Terenkripsi</span>
        </div>
        <h1 style={{ fontSize: 90, fontWeight: 900, color: 'white', margin: 0, letterSpacing: '-3px', lineHeight: 1, textShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
          Pembayaran <span style={{ color: 'rgba(255,255,255,0.75)' }}>Aman</span>
        </h1>
        <p style={{ fontSize: 28, color: 'rgba(255,255,255,0.7)', fontWeight: 500, marginTop: 10 }}>Multi-channel, pilih yang termudah</p>
      </div>

      {/* Phone */}
      <div style={{
        width: 520, height: 940,
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 72, padding: 16,
        boxShadow: '0 60px 120px rgba(0,0,0,0.30)',
        border: '1px solid rgba(255,255,255,0.25)',
        transform: `scale(${entrance})`,
        position: 'relative',
      }}>
        <div style={{
          width: '100%', height: '100%',
          backgroundColor: 'white', borderRadius: 58,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Methods grid */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, padding: 36,
            opacity: methodsFadeOut, transform: `scale(${methodsIn})`, position: 'absolute',
          }}>
            {METHODS.map((m, i) => {
              const mIn = spring({ frame: frame - i * 5, fps, config: { damping: 14 } });
              return (
                <div key={i} style={{
                  padding: '18px 14px', border: `2px solid ${m.color}25`,
                  borderRadius: 18, textAlign: 'center', fontWeight: 800,
                  color: m.color, fontSize: 22, backgroundColor: `${m.color}08`,
                  transform: `scale(${mIn})`, opacity: mIn,
                }}>
                  {m.name}
                </div>
              );
            })}
          </div>

          {/* Loader */}
          <div style={{
            position: 'absolute', width: 88, height: 88,
            border: `7px solid #F1F5F9`, borderTop: `7px solid ${colors.primary}`,
            borderRadius: '50%', transform: `rotate(${loaderRot}deg)`, opacity: loaderOpacity,
          }} />

          {/* Shield */}
          <div style={{ opacity: shieldPop, transform: `scale(${shieldPop})`, position: 'absolute', top: 120 }}>
            <svg width="150" height="150" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L3 6v6c0 5.25 3.75 10.15 9 11.5C17.25 22.15 21 17.25 21 12V6L12 2z" fill={`${colors.primary}18`} stroke={colors.primary} strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
          </div>

          <div style={{ position: 'absolute', opacity: checkPop, transform: `scale(${checkPop})` }}>
            <svg width="90" height="90" viewBox="0 0 24 24" fill="none">
              <path d="M5 12l5 5L19 7" stroke={colors.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Success card */}
          <div style={{
            position: 'absolute', bottom: 48, width: '82%',
            backgroundColor: '#F0FDF4', border: '2px solid #BBF7D0',
            borderRadius: 24, padding: '26px 22px',
            transform: `translateY(${interpolate(cardSlide, [0, 1], [240, 0])}px)`,
            opacity: cardSlide, textAlign: 'center',
          }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#166534' }}>Pembayaran Diterima</div>
            <div style={{ fontSize: 20, color: '#16A34A', marginTop: 4 }}>Pesanan Anda segera diproses</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
