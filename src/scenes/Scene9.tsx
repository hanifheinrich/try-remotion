import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { colors } from '../styles';

const BG = 'linear-gradient(155deg, #00A79D 0%, #0284C7 100%)';

export default function Scene9() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance  = spring({ frame, fps, config: { damping: 15, stiffness: 80 } });
  const checkPop  = spring({ frame: frame - 15, fps, config: { damping: 12, stiffness: 120 } });
  const profileIn = spring({ frame: frame - 28, fps, config: { damping: 14 } });
  const statusIn  = interpolate(frame, [55, 72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
        transform: `translateY(${interpolate(entrance, [0, 1], [24, 0])}px)`,
      }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, backgroundColor: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 100, padding: '8px 24px', marginBottom: 18 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'white' }} />
          <span style={{ fontSize: 26, fontWeight: 600, color: 'white' }}>Respons Cepat</span>
        </div>
        <h1 style={{ fontSize: 80, fontWeight: 900, color: 'white', margin: 0, letterSpacing: '-3px', lineHeight: 1, textShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
          Pendampingan <span style={{ color: 'rgba(255,255,255,0.75)' }}>Profesional</span>
        </h1>
        <p style={{ fontSize: 28, color: 'rgba(255,255,255,0.7)', fontWeight: 500, marginTop: 10 }}>
          Langsung hadir di depan pintu Anda
        </p>
      </div>

      {/* Phone */}
      <div style={{
        width: 520, height: 980,
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 72, padding: 16,
        boxShadow: '0 60px 120px rgba(0,0,0,0.30)',
        border: '1px solid rgba(255,255,255,0.25)',
        transform: `scale(${entrance})`,
      }}>
        <div style={{
          width: '100%', height: '100%',
          backgroundColor: 'white', borderRadius: 58,
          padding: '36px 32px 40px',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          overflow: 'hidden',
        }}>
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', fontSize: 18, color: '#CBD5E1', marginBottom: 36 }}>
            <span>9:41</span><span>📶 🔋</span>
          </div>

          {/* Check */}
          <div style={{
            width: 110, height: 110, borderRadius: '50%',
            backgroundColor: '#F0FDF4', border: '3px solid #BBF7D0',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 24, transform: `scale(${checkPop})`, opacity: checkPop,
          }}>
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
              <path d="M5 12l5 5L19 7" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div style={{ fontSize: 28, fontWeight: 800, color: colors.text, marginBottom: 24, textAlign: 'center', opacity: checkPop }}>
            Tenaga Medis Ditugaskan
          </div>

          {/* Profile card */}
          <div style={{
            width: '100%', backgroundColor: '#F8FAFC',
            borderRadius: 24, padding: 26,
            border: '1px solid #E2E8F0',
            transform: `translateY(${interpolate(profileIn, [0, 1], [32, 0])}px)`,
            opacity: profileIn,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div style={{
                width: 88, height: 88, borderRadius: '50%', flexShrink: 0,
                background: `linear-gradient(135deg, ${colors.primary} 0%, #0284C7 100%)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="44" height="44" viewBox="0 0 24 24" fill="white">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 800, color: colors.text }}>Siska Rahayu, S.Kep</div>
                <div style={{ fontSize: 18, color: colors.sub, marginTop: 2 }}>Perawat Homecare</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginTop: 6 }}>
                  {[0,1,2,3,4].map(i => {
                    const s = spring({ frame: frame - (40 + i * 6), fps, config: { stiffness: 140, damping: 12 } });
                    return <span key={i} style={{ fontSize: 18, color: '#F59E0B', transform: `scale(${s})`, display: 'inline-block', opacity: s }}>★</span>;
                  })}
                  <span style={{ fontSize: 17, fontWeight: 700, color: colors.sub, marginLeft: 4 }}>4.9</span>
                </div>
              </div>
            </div>
          </div>

          {/* Status */}
          <div style={{
            marginTop: 'auto', width: '100%',
            background: `linear-gradient(135deg, ${colors.primary}, #0284C7)`,
            borderRadius: 18, padding: '20px', color: 'white',
            textAlign: 'center', fontWeight: 800, fontSize: 22,
            opacity: statusIn,
            transform: `translateY(${interpolate(statusIn, [0, 1], [20, 0])}px)`,
          }}>
            SEDANG MENUJU LOKASI
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
