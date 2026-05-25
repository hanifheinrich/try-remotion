import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { colors } from '../styles';

// Light teal — visual contrast after full-gradient scenes
const BG = 'linear-gradient(155deg, #E6FFFE 0%, #EFF6FF 100%)';

export default function Scene11() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame, fps, config: { damping: 15, stiffness: 80 } });
  const cardIn  = spring({ frame: frame - 12, fps, config: { damping: 14 } });
  const stars   = [0,1,2,3,4].map(i => spring({ frame: frame - (42 + i * 6), fps, config: { stiffness: 140, damping: 12 } }));
  const quoteIn = interpolate(frame, [60, 78], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{
      background: BG,
      fontFamily: 'Poppins, sans-serif',
      padding: '80px 90px',
      display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center',
    }}>

      {/* Soft decorative circles */}
      <div style={{ position: 'absolute', top: -200, right: -200, width: 600, height: 600, borderRadius: '50%', backgroundColor: `${colors.primary}10`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -200, left: -200, width: 600, height: 600, borderRadius: '50%', backgroundColor: '#0284C710', pointerEvents: 'none' }} />

      {/* Headline */}
      <div style={{
        textAlign: 'center', marginBottom: 52, width: '100%',
        opacity: titleIn,
        transform: `translateY(${interpolate(titleIn, [0, 1], [28, 0])}px)`,
      }}>
        <div style={{ fontSize: 106, fontWeight: 900, color: colors.text, lineHeight: 1, letterSpacing: '-4px' }}>
          KELUARGA <span style={{ color: colors.primary }}>TENANG</span>
        </div>
        <p style={{ fontSize: 34, color: colors.sub, fontWeight: 500, marginTop: 16 }}>
          Layanan selesai dengan kasih sayang.
        </p>
      </div>

      {/* Review card */}
      <div style={{
        width: '100%', maxWidth: 820,
        backgroundColor: 'white',
        borderRadius: 32, padding: '52px 56px',
        boxShadow: '0 20px 80px rgba(0,167,157,0.12)',
        border: `1px solid ${colors.primary}20`,
        transform: `scale(${cardIn})`, opacity: cardIn,
      }}>
        {/* Status badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 100, padding: '8px 22px', marginBottom: 28 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10B981' }} />
          <span style={{ fontSize: 22, fontWeight: 700, color: '#065F46' }}>LAYANAN SELESAI</span>
        </div>

        {/* Reviewer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28 }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%', flexShrink: 0,
            background: `linear-gradient(135deg, ${colors.primary}, #0284C7)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="white">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 26, fontWeight: 800, color: colors.text }}>Budi Santoso</div>
            <div style={{ fontSize: 20, color: colors.sub }}>Pasien Homecare, Padang</div>
          </div>
        </div>

        {/* Quote */}
        <p style={{
          fontSize: 30, color: colors.sub, fontWeight: 500,
          lineHeight: 1.6, fontStyle: 'italic', marginBottom: 32,
          opacity: quoteIn,
        }}>
          "Pendamping sangat sabar dan profesional. Keluarga kami merasa tenang karena ada yang merawat dengan serius."
        </p>

        {/* Stars */}
        <div style={{ display: 'flex', gap: 12 }}>
          {stars.map((s, i) => (
            <span key={i} style={{ fontSize: 52, color: '#F59E0B', transform: `scale(${s})`, display: 'inline-block', opacity: s }}>★</span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
}
