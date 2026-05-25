import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';

// Dark crimson gradient — peak tension in problem arc
const BG = 'linear-gradient(155deg, #0A0000 0%, #1A0505 60%, #0B1020 100%)';

export default function Scene3() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance
  const entrance = spring({ frame, fps, config: { damping: 15 } });
  const exit      = interpolate(frame, [75, 90], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Slow zoom (Ken Burns)
  const zoom = interpolate(frame, [0, 90], [1, 1.12]);

  return (
    <AbsoluteFill style={{
      background: BG,
      justifyContent: 'center', alignItems: 'center',
      fontFamily: 'Poppins, sans-serif',
      opacity: exit, overflow: 'hidden',
    }}>

      {/* Decorative red glow */}
      <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(220,38,38,0.12) 0%, transparent 70%)', transform: `scale(${zoom})`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: -300, right: -300, width: 750, height: 750, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.02)', pointerEvents: 'none' }} />

      <div style={{ textAlign: 'center', transform: `scale(${zoom})`, zIndex: 10 }}>

        {/* Narrative */}
        <div style={{
          opacity: entrance,
          transform: `translateY(${interpolate(entrance, [0, 1], [40, 0])}px)`,
        }}>
          <h2 style={{ fontSize: 64, color: 'white', fontWeight: 800, margin: 0, letterSpacing: '-2px', lineHeight: 1.2 }}>
            Sudah malam,
          </h2>
          <p style={{ fontSize: 42, color: 'rgba(255,255,255,0.5)', marginTop: 20, fontWeight: 400, letterSpacing: '-0.5px' }}>
            Pintu darurat seolah terkunci.
          </p>
        </div>
      </div>

      {/* Grain overlay (deterministic SVG noise) */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.04, pointerEvents: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      }} />
    </AbsoluteFill>
  );
}
