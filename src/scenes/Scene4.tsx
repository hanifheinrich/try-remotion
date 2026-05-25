import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { colors } from '../styles';

const BG = 'linear-gradient(155deg, #0A0505 0%, #1A0808 80%, #0B1A30 100%)';

const STEPS = [
  'Cari info layanan satu per satu',
  'Telepon sana-sini, tidak ada yang angkat',
  'Keluar rumah tengah malam',
  'Antri berjam-jam di rumah sakit',
];

export default function Scene4() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn  = spring({ frame, fps, config: { damping: 15, stiffness: 80 } });
  const clockIn  = spring({ frame, fps, config: { damping: 15 } });
  const minuteRot = interpolate(frame, [0, 90], [0, 720]);
  const hourRot   = interpolate(frame, [0, 90], [0, 72]);

  return (
    <AbsoluteFill style={{
      background: BG,
      fontFamily: 'Poppins, sans-serif',
      padding: '80px 90px',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
    }}>

      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -300, right: -300, width: 800, height: 800, borderRadius: '50%', backgroundColor: 'rgba(239,68,68,0.05)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -200, left: -200, width: 600, height: 600, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.03)', pointerEvents: 'none' }} />

      {/* Eyebrow */}
      <p style={{
        fontSize: 28, fontWeight: 600, color: '#F87171',
        margin: '0 0 18px', letterSpacing: '1px',
        opacity: titleIn,
        transform: `translateY(${interpolate(titleIn, [0, 1], [16, 0])}px)`,
      }}>
        Tanpa Dampingi.id
      </p>

      {/* Headline */}
      <div style={{
        opacity: titleIn,
        transform: `translateY(${interpolate(titleIn, [0, 1], [30, 0])}px)`,
        marginBottom: 52,
      }}>
        <div style={{ fontSize: 96, fontWeight: 900, color: 'white', lineHeight: 1, letterSpacing: '-4px' }}>
          WAKTU &amp; TENAGA
        </div>
        <div style={{ fontSize: 96, fontWeight: 900, color: '#F87171', lineHeight: 1, letterSpacing: '-4px', textShadow: '0 0 40px rgba(248,113,113,0.5)' }}>
          TERKURAS.
        </div>
      </div>

      {/* Row: clock + steps */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 64 }}>

        {/* Clock */}
        <div style={{
          flexShrink: 0, width: 210, height: 210, borderRadius: '50%',
          border: '6px solid rgba(248,113,113,0.25)',
          position: 'relative',
          transform: `scale(${clockIn})`, opacity: clockIn,
          backgroundColor: 'rgba(255,255,255,0.04)',
        }}>
          {[...Array(12)].map((_, i) => (
            <div key={i} style={{
              position: 'absolute', width: 3, height: 12,
              backgroundColor: 'rgba(255,255,255,0.25)',
              top: 8, left: '50%',
              transformOrigin: `1.5px 89px`,
              transform: `translateX(-50%) rotate(${i * 30}deg)`,
              borderRadius: 2,
            }} />
          ))}
          {/* Hour hand */}
          <div style={{
            position: 'absolute', width: 6, height: 58,
            backgroundColor: 'white',
            bottom: '50%', left: 'calc(50% - 3px)',
            transformOrigin: 'bottom',
            transform: `rotate(${hourRot}deg)`,
            borderRadius: 3,
          }} />
          {/* Minute hand */}
          <div style={{
            position: 'absolute', width: 4, height: 82,
            backgroundColor: '#F87171',
            bottom: '50%', left: 'calc(50% - 2px)',
            transformOrigin: 'bottom',
            transform: `rotate(${minuteRot}deg)`,
            borderRadius: 2,
            boxShadow: '0 0 12px rgba(248,113,113,0.8)',
          }} />
          <div style={{ position: 'absolute', width: 14, height: 14, borderRadius: '50%', backgroundColor: '#F87171', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', boxShadow: '0 0 8px rgba(248,113,113,0.8)' }} />
        </div>

        {/* Step list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, flex: 1 }}>
          {STEPS.map((step, i) => {
            const spr = spring({ frame: frame - (8 + i * 14), fps, config: { damping: 14 } });
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 18,
                opacity: spr,
                transform: `translateX(${interpolate(spr, [0, 1], [24, 0])}px)`,
              }}>
                <div style={{
                  width: 34, height: 34, borderRadius: '50%',
                  backgroundColor: 'rgba(248,113,113,0.15)',
                  border: '1px solid rgba(248,113,113,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#F87171' }} />
                </div>
                <span style={{ fontSize: 28, fontWeight: 600, color: 'rgba(255,255,255,0.75)', lineHeight: 1.3 }}>{step}</span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}
