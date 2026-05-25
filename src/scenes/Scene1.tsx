import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { colors } from '../styles';

const BG = 'linear-gradient(155deg, #003D3A 0%, #0B2A45 100%)';

const WORDS = [
  { text: 'Kondisi', accent: false, delay: 0 },
  { text: 'darurat', accent: true,  delay: 10 },
  { text: 'datang',  accent: false, delay: 22 },
  { text: 'tanpa',   accent: false, delay: 33 },
  { text: 'rencana.',accent: false, delay: 44 },
];

export default function Scene1() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillIn  = spring({ frame, fps, config: { damping: 16, stiffness: 80 } });
  const barProg = spring({ frame, fps, config: { stiffness: 35, damping: 20 } });
  const subIn   = interpolate(frame, [44, 64], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: BG, fontFamily: 'Poppins, sans-serif', padding: '0 90px', justifyContent: 'center' }}>

      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -320, right: -320, width: 800, height: 800, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -280, left: -280, width: 700, height: 700, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />
      {/* Top highlight */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 300, background: 'linear-gradient(to bottom, rgba(255,255,255,0.06), transparent)', pointerEvents: 'none' }} />

      <div>
        {/* Pill tag */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 12,
          backgroundColor: 'rgba(255,255,255,0.12)',
          border: '1px solid rgba(255,255,255,0.25)',
          borderRadius: 100, padding: '10px 28px', marginBottom: 52,
          opacity: pillIn,
          transform: `translateY(${interpolate(pillIn, [0, 1], [18, 0])}px)`,
        }}>
          <div style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: colors.secondary }} />
          <span style={{ fontSize: 28, fontWeight: 600, color: 'white', letterSpacing: '-0.3px' }}>
            Layanan Medis di Rumah Anda
          </span>
        </div>

        {/* Headline */}
        <div style={{ fontSize: 118, fontWeight: 900, lineHeight: 1.0, letterSpacing: '-4px', margin: 0 }}>
          {WORDS.map(({ text, accent, delay }) => {
            const spr = spring({ frame: frame - delay, fps, config: { mass: 0.5, damping: 12, stiffness: 100 } });
            return (
              <span key={text} style={{
                display: 'inline-block', marginRight: 16,
                color: accent ? colors.secondary : 'white',
                opacity: spr,
                transform: `translateY(${interpolate(spr, [0, 1], [56, 0])}px)`,
              }}>
                {text}
              </span>
            );
          })}
        </div>

        {/* Accent bar */}
        <div style={{
          width: 200, height: 6, backgroundColor: colors.secondary,
          borderRadius: 4, marginTop: 56,
          transform: `scaleX(${barProg})`, transformOrigin: 'left',
          boxShadow: `0 0 20px ${colors.secondary}80`,
        }} />

        {/* Subtext */}
        <p style={{
          marginTop: 36, fontSize: 36, color: 'rgba(255,255,255,0.7)',
          fontWeight: 500, lineHeight: 1.5, margin: '36px 0 0',
          opacity: subIn,
          transform: `translateY(${interpolate(subIn, [0, 1], [16, 0])}px)`,
        }}>
          Padahal keluarga butuh pertolongan segera.
        </p>
      </div>
    </AbsoluteFill>
  );
}
