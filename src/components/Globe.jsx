import { useEffect, useRef } from 'react'
import createGlobe from 'cobe'

const CITIES = [
  { id: 'nyc', location: [40.7128,  -74.0060], label: 'New York',    base: 2847 },
  { id: 'lon', location: [51.5074,   -0.1278], label: 'London',      base: 1923 },
  { id: 'tok', location: [35.6762,  139.6503], label: 'Tokyo',       base: 3102 },
  { id: 'nai', location: [-1.2921,   36.8219], label: 'Nairobi',     base: 742  },
  { id: 'syd', location: [-33.8688, 151.2093], label: 'Sydney',      base: 891  },
  { id: 'sin', location: [1.3521,   103.8198], label: 'Singapore',   base: 1204 },
  { id: 'mum', location: [19.0760,   72.8777], label: 'Mumbai',      base: 1567 },
  { id: 'dxb', location: [25.2048,   55.2708], label: 'Dubai',       base: 983  },
  { id: 'lax', location: [34.0522, -118.2437], label: 'Los Angeles', base: 1738 },
  { id: 'sha', location: [31.2304,  121.4737], label: 'Shanghai',    base: 2341 },
  { id: 'sao', location: [-23.5505, -46.6333], label: 'São Paulo',   base: 654  },
]

const SIZE  = 741
const THETA = 0.3
const GLOBE_R = 0.8

// Matches COBE's internal latLonTo3D + applyRotation exactly
function latLonTo3D(lat, lon) {
  const latRad = (lat * Math.PI) / 180
  const lonRad = (lon * Math.PI) / 180 - Math.PI
  const cosLat = Math.cos(latRad)
  return [
    -cosLat * Math.cos(lonRad),
     Math.sin(latRad),
     cosLat * Math.sin(lonRad),
  ]
}

function project(lat, lon, phi) {
  const [px, py, pz] = latLonTo3D(lat, lon).map(v => v * (GLOBE_R + 0.05))

  const cx = Math.cos(THETA), sx = Math.sin(THETA)
  const cy = Math.cos(phi),   sy = Math.sin(phi)

  const rx =  cy * px + sy * pz
  const ry =  sy * sx * px + cx * py - cy * sx * pz
  const rz = -sy * cx * px + sx * py + cy * cx * pz

  // Convert from [-1,1] NDC to pixel coords in SIZE×SIZE container
  const x = ((rx + 1) / 2) * SIZE
  const y = ((-ry + 1) / 2) * SIZE

  return { x, y, depth: rz }
}

export default function Globe() {
  const canvasRef = useRef(null)
  const labelsRef = useRef({})
  const countsRef = useRef({})
  const phiRef    = useRef(0)

  CITIES.forEach(c => { countsRef.current[c.id] = c.base })

  useEffect(() => {
    let animFrame

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width:  SIZE * 2,
      height: SIZE * 2,
      phi: 0,
      theta: THETA,
      dark: 1,
      diffuse: 1.8,
      mapSamples: 16000,
      mapBrightness: 10,
      baseColor: [0.15, 0.15, 0.15],
      markerColor: [1, 0.278, 0.016],
      glowColor: [0.3, 0.3, 0.3],
      markers: [],
    })

    function animate() {
      phiRef.current += 0.002
      globe.update({ phi: phiRef.current })

      CITIES.forEach(c => {
        const el = labelsRef.current[c.id]
        if (!el) return
        const { x, y, depth } = project(c.location[0], c.location[1], phiRef.current)
        // Only show when clearly on the front face (depth > 0.15)
        const opacity = Math.max(0, Math.min(1, (depth - 0.15) / 0.15))
        el.style.left    = x + 'px'
        el.style.top     = y + 'px'
        el.style.opacity = opacity
      })

      animFrame = requestAnimationFrame(animate)
    }
    animate()

    const countInterval = setInterval(() => {
      CITIES.forEach(c => {
        countsRef.current[c.id] += Math.floor(Math.random() * 4)
        const el = labelsRef.current[c.id]
        if (el) {
          const numEl = el.querySelector('.count')
          if (numEl) numEl.textContent = countsRef.current[c.id].toLocaleString()
        }
      })
    }, 900)

    return () => {
      cancelAnimationFrame(animFrame)
      clearInterval(countInterval)
      globe.destroy()
    }
  }, [])

  return (
    <div style={{
      width: '100%', height: '100%',
      background: '#000',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ position: 'relative', width: SIZE, height: SIZE }}>
        <canvas
          ref={canvasRef}
          width={SIZE * 2}
          height={SIZE * 2}
          style={{ width: SIZE, height: SIZE, display: 'block' }}
        />

        {CITIES.map(c => (
          <div
            key={c.id}
            ref={el => { labelsRef.current[c.id] = el }}
            style={{
              position: 'absolute',
              transform: 'translate(-50%, -110%)',
              pointerEvents: 'none',
              transition: 'opacity 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
            }}
          >
            {/* Chip */}
            <div style={{
              background: '#0629DB',
              borderRadius: 6,
              padding: '4px 8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              whiteSpace: 'nowrap',
            }}>
              {/* Count + users */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
                <span
                  className="count"
                  style={{
                    fontFamily: "'Helvetica Neue', sans-serif",
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                  }}
                >
                  {c.base.toLocaleString()}
                </span>
                <span style={{
                  fontFamily: "'Helvetica Neue', sans-serif",
                  fontSize: 8,
                  fontWeight: 500,
                  color: 'rgba(255,255,255,0.8)',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  lineHeight: 1,
                }}>users</span>
              </div>
              {/* City */}
              <span style={{
                fontFamily: "'Helvetica Neue', sans-serif",
                fontSize: 8,
                fontWeight: 400,
                color: 'rgba(255,255,255,0.7)',
                letterSpacing: '0.04em',
                lineHeight: 1,
              }}>
                {c.label}
              </span>
            </div>
            {/* Stem dot */}
            <div style={{
              width: 4,
              height: 4,
              borderRadius: '50%',
              background: '#0629DB',
            }} />
          </div>
        ))}
      </div>
    </div>
  )
}
