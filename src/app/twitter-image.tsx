import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'COMPOUND — AI Product Studio'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0A0A08',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Subtle grid lines */}
        <div
          style={{
            position: 'absolute',
            top: '25%',
            left: 0,
            right: 0,
            height: 1,
            background: 'rgba(30, 30, 26, 0.5)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '75%',
            left: 0,
            right: 0,
            height: 1,
            background: 'rgba(30, 30, 26, 0.5)',
          }}
        />

        {/* Wordmark */}
        <div
          style={{
            fontSize: 120,
            fontWeight: 400,
            letterSpacing: '-0.04em',
            color: '#F5F3ED',
            fontFamily: 'serif',
            marginBottom: 24,
          }}
        >
          COMPOUND
        </div>

        {/* Accent line */}
        <div
          style={{
            width: 120,
            height: 2,
            background: '#C8FF3E',
            marginBottom: 32,
          }}
        />

        {/* Tagline */}
        <div
          style={{
            fontSize: 28,
            color: '#6B6B60',
            fontFamily: 'system-ui',
            letterSpacing: '0.02em',
          }}
        >
          Models deprecate. Architecture compounds.
        </div>

        {/* Corner accent dot */}
        <div
          style={{
            position: 'absolute',
            top: 40,
            right: 40,
            width: 12,
            height: 12,
            borderRadius: '50%',
            background: '#C8FF3E',
          }}
        />

        {/* Bottom label */}
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            fontSize: 16,
            color: '#6B6B60',
            fontFamily: 'monospace',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          AI Product Studio — Cologne, Germany
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
