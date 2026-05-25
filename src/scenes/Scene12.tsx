import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import { colors } from '../styles';

const BG = 'linear-gradient(155deg, #00C4B8 0%, #0EA5E9 100%)';

export default function Scene12() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoIn  = spring({ frame: frame - 8,  fps, config: { damping: 14, stiffness: 100 } });
  const crossIn = spring({ frame: frame - 32, fps, config: { damping: 12, stiffness: 120 } });
  const brandIn = spring({ frame: frame - 52, fps, config: { damping: 15 } });
  const ctaIn   = spring({ frame: frame - 80, fps, config: { damping: 15 } });

  const fullText   = 'Dampingi.id';
  const charsShown = Math.floor(interpolate(frame, [52, 84], [0, fullText.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const cursor     = Math.floor(frame / 8) % 2 === 0;
  const pulse      = Math.sin(frame / 14) * 0.025;

  return (
    <AbsoluteFill style={{
      background: BG,
      fontFamily: 'Poppins, sans-serif',
      justifyContent: 'center', alignItems: 'center',
    }}>

      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -350, right: -350, width: 900, height: 900, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.08)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -300, left: -300, width: 800, height: 800, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 400, background: 'linear-gradient(to bottom, rgba(255,255,255,0.06), transparent)', pointerEvents: 'none' }} />

      <div style={{ textAlign: 'center', zIndex: 10, padding: '0 80px', width: '100%' }}>

        {/* Logo row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, marginBottom: 56 }}>
          <div style={{ transform: `scale(${interpolate(logoIn, [0, 1], [0.85, 1])})`, opacity: logoIn }}>
            <svg width="160" height="160" viewBox="0 0 200 200" style={{ overflow: 'visible' }}>
              <path
                d="M100 178 C100 178 186 128 186 74 C186 38 148 22 118 44 C108 51 100 64 100 64 C100 64 92 51 82 44 C52 22 14 38 14 74 C14 128 100 178 100 178 Z"
                fill="none" stroke="white" strokeWidth="14"
                strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray="650"
                strokeDashoffset={650 * (1 - logoIn)}
              />
              <g style={{ opacity: crossIn, transform: `scale(${crossIn})`, transformOrigin: '100px 92px' }}>
                <rect x="91" y="62" width="18" height="60" rx="9" fill="white" />
                <rect x="70" y="83" width="60" height="18" rx="9" fill="white" />
              </g>
            </svg>
          </div>

          <div style={{
            fontSize: 110, fontWeight: 700,
            color: 'white', letterSpacing: '-4px',
            textShadow: '0 4px 30px rgba(0,0,0,0.15)',
            whiteSpace: 'nowrap', display: 'flex', alignItems: 'center',
            opacity: brandIn,
            transform: `translateX(${interpolate(brandIn, [0, 1], [-24, 0])}px)`,
          }}>
            {fullText.substring(0, charsShown)}
            {frame < 90 && cursor && (
              <div style={{ width: 5, height: 72, backgroundColor: 'white', marginLeft: 6, borderRadius: 2, opacity: 0.8 }} />
            )}
          </div>
        </div>

        {/* CTA section */}
        <div style={{ opacity: ctaIn, transform: `translateY(${interpolate(ctaIn, [0, 1], [36, 0])}px)` }}>
          <h3 style={{ fontSize: 38, fontWeight: 700, color: 'rgba(255,255,255,0.8)', marginBottom: 12, letterSpacing: '1px' }}>
            PENANGANAN TEPAT &amp; CEPAT
          </h3>
          <p style={{ fontSize: 28, color: 'rgba(255,255,255,0.65)', fontWeight: 500, marginBottom: 44 }}>
            Layanan homecare &amp; sewa alat kesehatan di Padang
          </p>

          {/* WhatsApp CTA button */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 20,
            padding: '28px 72px',
            backgroundColor: '#25D366',
            borderRadius: 22,
            color: 'white', fontSize: 44, fontWeight: 900,
            boxShadow: '0 24px 64px rgba(37,211,102,0.45)',
            transform: `scale(${1 + pulse})`,
            letterSpacing: '-0.5px',
          }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.856L.057 23.571a.75.75 0 00.92.92l5.714-1.475A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.96 0-3.8-.528-5.385-1.445l-.386-.228-4.003 1.032 1.032-3.974-.25-.399A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            CHAT WHATSAPP
          </div>

          {/* Contact row */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginTop: 44 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, backgroundColor: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.35)', borderRadius: 14, padding: '14px 26px' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" fill="white" />
              </svg>
              <span style={{ fontSize: 28, fontWeight: 800, color: 'white' }}>0878-9563-4747</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, backgroundColor: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.35)', borderRadius: 14, padding: '14px 26px' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="6" stroke="white" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="white" />
              </svg>
              <span style={{ fontSize: 28, fontWeight: 800, color: 'white' }}>@dampingi_id</span>
            </div>
          </div>

          {/* Website */}
          <div style={{ marginTop: 28, fontSize: 28, fontWeight: 600, color: 'rgba(255,255,255,0.7)', letterSpacing: '1px' }}>
            www.dampingi.id
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
