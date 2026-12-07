import { ImageResponse } from 'next/og';

export const alt = 'SizeSnap - Free Image Compressor in KB, Govt Exam Photo & PDF Tools';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #1E255E 0%, #2B3684 55%, #414FA8 100%)',
          padding: '60px 68px',
          color: '#FFFFFF',
          fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '12px',
                background: '#FFFFFF',
                color: '#414FA8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '30px',
                fontWeight: 900,
              }}
            >
              S
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '30px', fontWeight: 800, letterSpacing: '-0.02em' }}>
                SizeSnap.in
              </span>
              <span style={{ fontSize: '16px', color: '#C7D2FE', fontWeight: 500 }}>
                100% Client-Side • Zero Server Uploads • Forever Free
              </span>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(16, 185, 129, 0.2)',
              border: '1px solid rgba(110, 231, 183, 0.45)',
              color: '#A7F3D0',
              padding: '10px 20px',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: 700,
            }}
          >
            Official 2026 Exam Presets
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1020px' }}>
          <div
            style={{
              fontSize: '58px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
            }}
          >
            Compress Photos in Exact KB &amp; Resize Govt Exam Documents
          </div>
          <div style={{ fontSize: '24px', color: '#E0E7FF', lineHeight: 1.4 }}>
            Exact 10KB, 20KB, 50KB photos, 100KB–140KB PDFs, Passport Photos, Name &amp; Date (DOP) stamps for SSC, UPSC, CUET, IBPS, Railway &amp; PAN.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {['20KB Photo', '50KB Passport', '10-20KB Signature', '140KB PDF', 'SSC / UPSC / CUET'].map(
            (item) => (
              <div
                key={item}
                style={{
                  background: 'rgba(255, 255, 255, 0.14)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  padding: '12px 22px',
                  borderRadius: '8px',
                  fontSize: '20px',
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                {item}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
