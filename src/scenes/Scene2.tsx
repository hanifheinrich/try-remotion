import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { colors } from '../styles';

const BG = 'linear-gradient(155deg, #0D0D1A 0%, #1A0808 100%)';

const PROBLEMS = [
  { label: 'Stok alat medis kosong',        color: '#F87171' },
  { label: 'Antrian RS berjam-jam',          color: '#FB923C' },
  { label: 'Tidak tahu harus hubungi siapa', color: '#F87171' },
];

export default function Scene2() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headline = spring({ frame: frame - 5, fps, config: { damping: 15, stiffness: 90 } });

  return (
    <AbsoluteFill style={{
      background: BG,
      fontFamily: 'Poppins, sans-serif',
      padding: '0 90px',
      justifyContent: 'center',
    }}>

      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -300, right: -300, width: 750, height: 750, borderRadius: '50%', backgroundColor: 'rgba(248,113,113,0.04)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -250, left: -250, width: 650, height: 650, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.03)', pointerEvents: 'none' }} />

      <div>
        {/* Eyebrow */}
        <p style={{
          fontSize: 30, fontWeight: 600, color: 'rgba(255,255,255,0.5)',
          margin: '0 0 14px', letterSpacing: '0.5px',
          opacity: headline,
          transform: `translateY(${interpolate(headline, [0, 1], [16, 0])}px)`,
        }}>
          Ketika darurat datang...
        </p>

        {/* Big headline */}
        <div style={{
          opacity: headline,
          transform: `translateY(${interpolate(headline, [0, 1], [40, 0])}px)`,
          marginBottom: 56,
        }}>
          <div style={{ fontSize: 60, fontWeight: 700, color: 'rgba(255,255,255,0.65)', lineHeight: 1, letterSpacing: '-1px' }}>
            Bingung cari
          </div>
          <div style={{
            fontSize: 148, fontWeight: 900, lineHeight: 0.9, letterSpacing: '-6px',
            color: colors.secondary,
            textShadow: `0 0 60px ${colors.secondary}60`,
          }}>
            DI MANA?
          </div>
        </div>

        {/* Problem pills */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {PROBLEMS.map(({ label, color }, i) => {
            const spr = spring({ frame: frame - (40 + i * 12), fps, config: { damping: 14 } });
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 20,
                backgroundColor: 'rgba(255,255,255,0.06)',
                border: `1px solid ${color}40`,
                borderRadius: 18, padding: '20px 28px',
                opacity: spr,
                transform: `translateX(${interpolate(spr, [0, 1], [-30, 0])}px)`,
              }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: color, flexShrink: 0, boxShadow: `0 0 10px ${color}80` }} />
                <span style={{ fontSize: 32, fontWeight: 700, color: 'white' }}>{label}</span>
              </div>
            );
          })}
        </div>

        {/* Sub */}
        <p style={{
          marginTop: 44, fontSize: 28, color: 'rgba(255,255,255,0.45)', fontWeight: 500,
          opacity: spring({ frame: frame - 76, fps, config: { damping: 15 } }),
        }}>
          Dampingi.id hadir sebagai solusinya.
        </p>
      </div>
    </AbsoluteFill>
  );
}
