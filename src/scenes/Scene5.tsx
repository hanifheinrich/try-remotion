import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { colors } from '../styles';

const BG = 'linear-gradient(155deg, #00C4B8 0%, #0EA5E9 100%)';

export default function Scene5() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneIn   = spring({ frame, fps, config: { damping: 18, stiffness: 60 } });
  const drawHeart = spring({ frame: frame - 12, fps, config: { damping: 14, stiffness: 100 } });
  const popCross  = spring({ frame: frame - 42, fps, config: { damping: 12, stiffness: 120 } });
  const brandIn   = spring({ frame: frame - 62, fps, config: { damping: 15 } });
  const tagIn     = spring({ frame: frame - 90, fps, config: { damping: 15 } });

  return (
    <AbsoluteFill style={{
      background: BG,
      justifyContent: 'center', alignItems: 'center',
      fontFamily: 'Poppins, sans-serif',
      opacity: interpolate(sceneIn, [0, 1], [0, 1]),
    }}>

      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -350, right: -350, width: 900, height: 900, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.08)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -300, left: -300, width: 800, height: 800, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 400, background: 'linear-gradient(to bottom, rgba(255,255,255,0.08), transparent)', pointerEvents: 'none' }} />

      <div style={{
        textAlign: 'center',
        transform: `translateY(${interpolate(sceneIn, [0, 1], [40, 0])}px)`,
        width: '100%', padding: '0 80px',
      }}>

        {/* Eyebrow */}
        <p style={{ fontSize: 36, color: 'rgba(255,255,255,0.8)', fontWeight: 600, marginBottom: 52, opacity: sceneIn }}>
          Kini, ada solusi pasti...
        </p>

        {/* Logo row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 32, marginBottom: 64 }}>

          {/* Heart + cross */}
          <div style={{ transform: `scale(${interpolate(drawHeart, [0, 1], [0.8, 1])})`, opacity: drawHeart }}>
            <svg width="210" height="210" viewBox="0 0 200 200" style={{ overflow: 'visible' }}>
              <path
                d="M100 178 C100 178 186 128 186 74 C186 38 148 22 118 44 C108 51 100 64 100 64 C100 64 92 51 82 44 C52 22 14 38 14 74 C14 128 100 178 100 178 Z"
                fill="none"
                stroke="white"
                strokeWidth="14"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="650"
                strokeDashoffset={650 * (1 - drawHeart)}
              />
              <g style={{ opacity: popCross, transform: `scale(${popCross})`, transformOrigin: '100px 92px' }}>
                <rect x="91" y="62" width="18" height="60" rx="9" fill="white" />
                <rect x="70" y="83" width="60" height="18" rx="9" fill="white" />
              </g>
            </svg>
          </div>

          {/* Wordmark */}
          <div style={{
            fontSize: 130, fontWeight: 600,
            color: 'white', letterSpacing: '-5px',
            textShadow: '0 4px 30px rgba(0,0,0,0.15)',
            opacity: brandIn,
            transform: `translateX(${interpolate(brandIn, [0, 1], [-28, 0])}px)`,
            whiteSpace: 'nowrap',
          }}>
            Dampingi.id
          </div>
        </div>

        {/* Tagline badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 16,
          padding: '22px 52px',
          backgroundColor: 'rgba(255,255,255,0.18)',
          border: '1px solid rgba(255,255,255,0.35)',
          borderRadius: 22,
          color: 'white', fontSize: 30, fontWeight: 700,
          opacity: tagIn,
          transform: `translateY(${interpolate(tagIn, [0, 1], [28, 0])}px)`,
          backdropFilter: 'blur(10px)',
        }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'white', flexShrink: 0 }} />
          Perawatan kesehatan langsung di rumah Anda
        </div>
      </div>
    </AbsoluteFill>
  );
}
