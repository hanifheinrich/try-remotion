import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { colors } from '../styles';

const BG = 'linear-gradient(155deg, #00A79D 0%, #0369A1 100%)';

const ITEMS = [
  { title: 'Tenaga Medis Terverifikasi', desc: 'Perawat & dokter berlisensi resmi',   delay: 18 },
  { title: 'SOP Klinis Ketat',           desc: 'Prosedur medis standar nasional',      delay: 34 },
  { title: 'Laporan Real-time',          desc: 'Update kondisi pasien setiap saat',    delay: 50 },
];

export default function Scene10() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame, fps, config: { damping: 15, stiffness: 80 } });
  const iconIn  = spring({ frame, fps, config: { damping: 12, stiffness: 100 } });
  const quoteIn = interpolate(frame, [65, 82], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{
      background: BG,
      fontFamily: 'Poppins, sans-serif',
      padding: '80px 90px',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
    }}>

      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -300, right: -300, width: 750, height: 750, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.07)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -250, left: -250, width: 650, height: 650, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />

      {/* Shield icon */}
      <div style={{
        width: 100, height: 100, borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.15)',
        border: '1px solid rgba(255,255,255,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 32,
        transform: `scale(${iconIn}) rotate(${interpolate(iconIn, [0, 1], [-8, 0])}deg)`,
        opacity: iconIn,
      }}>
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L3 6v6c0 5.25 3.75 10.15 9 11.5C17.25 22.15 21 17.25 21 12V6L12 2z" fill="rgba(255,255,255,0.2)" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Headline */}
      <div style={{
        marginBottom: 48,
        opacity: titleIn,
        transform: `translateY(${interpolate(titleIn, [0, 1], [28, 0])}px)`,
      }}>
        <div style={{ fontSize: 100, fontWeight: 900, color: 'white', lineHeight: 1, letterSpacing: '-4px', textShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
          PENANGANAN
        </div>
        <div style={{ fontSize: 100, fontWeight: 900, color: 'rgba(255,255,255,0.75)', lineHeight: 1, letterSpacing: '-4px' }}>
          TERSTANDAR
        </div>
      </div>

      {/* Checklist */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {ITEMS.map(({ title, desc, delay }, i) => {
          const spr = spring({ frame: frame - delay, fps, config: { damping: 14 } });
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 22,
              backgroundColor: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 20, padding: '20px 26px',
              opacity: spr,
              transform: `translateX(${interpolate(spr, [0, 1], [-24, 0])}px)`,
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                backgroundColor: spr > 0.7 ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12l5 5L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 32, fontWeight: 800, color: 'white', letterSpacing: '-0.5px' }}>{title}</div>
                <div style={{ fontSize: 22, color: 'rgba(255,255,255,0.65)', fontWeight: 500, marginTop: 2 }}>{desc}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quote */}
      <p style={{
        marginTop: 40, fontSize: 28, color: 'rgba(255,255,255,0.6)', fontWeight: 500,
        opacity: quoteIn,
        transform: `translateY(${interpolate(quoteIn, [0, 1], [12, 0])}px)`,
      }}>
        Pasien tenang. Keluarga senang.
      </p>
    </AbsoluteFill>
  );
}
