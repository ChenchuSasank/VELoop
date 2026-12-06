import { useId } from 'react'
import { Check } from 'lucide-react'
import { levelConfig, levelTier, TIER_NAMES } from '../../data/levels'
import styles from './LevelBadge.module.css'

const SHAPE = 'M70 6 C96 14 118 16 124 18 C124 78 110 116 70 138 C30 116 16 78 16 18 C22 16 44 14 70 6 Z'

const METALS = [
  { hi: '#f7c99a', mid: '#cd7f32', lo: '#8a4b1c', dark: '#3d200c' },
  { hi: '#ffffff', mid: '#c4ccdc', lo: '#7c879b', dark: '#2f3646' },
  { hi: '#fff3bf', mid: '#f0b93a', lo: '#a9741a', dark: '#5c3d0a' },
  { hi: '#eaf7ff', mid: '#8fc6ee', lo: '#4a7fb0', dark: '#1b3b62' },
  { hi: '#ffffff', mid: '#b9a8ff', lo: '#6a58c8', dark: '#2a2068' },
]
const STEEL = { hi: '#b3b9c9', mid: '#6f7689', lo: '#434859', dark: '#1a1d27' }
const GOLD = METALS[2]

const scale = (s) => `translate(70 72) scale(${s}) translate(-70 -72)`
const star = (cx, cy, r) => {
  const pts = []
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rr = i % 2 ? r * 0.45 : r
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`)
  }
  return 'M' + pts.join('L') + 'Z'
}

export default function LevelBadge({ n, size = 96, state = 'done', ribbon = false }) {
  const id = useId().replace(/:/g, '')
  const locked = state === 'locked'
  const tier = levelTier(n)
  const h = levelConfig(n).hue
  const m = locked ? STEEL : METALS[tier]
  const shape = SHAPE
  const stars = tier + 1
  const num = n > 99 ? 30 : n > 9 ? 40 : 46
  const stops = (x1, y1, x2, y2, key) => (
    <linearGradient id={id + key} x1={x1} y1={y1} x2={x2} y2={y2}>
      <stop offset="0" stopColor={m.hi} />
      <stop offset=".28" stopColor={m.mid} />
      <stop offset=".52" stopColor={m.lo} />
      <stop offset=".76" stopColor={m.mid} />
      <stop offset="1" stopColor={m.dark} />
    </linearGradient>
  )
  const wing = (
    <g fill={`url(#${id}m)`} stroke={m.dark} strokeWidth="1.2" strokeLinejoin="round">
      <path d="M18 66 C-2 62 -14 44 -12 22 C4 30 14 42 24 52 Z" />
      <path d="M16 82 C-6 82 -18 66 -18 46 C-2 54 10 66 22 72 Z" />
      <path d="M18 98 C0 102 -12 94 -16 76 C-2 82 10 88 24 90 Z" />
    </g>
  )

  return (
    <span className={`${styles.wrap} ${styles[state]}`} style={{ '--h': h, '--s': size + 'px' }}>
      <span className={styles.art}>
        <svg viewBox="-22 -16 184 188" width={size * 1.3} height={(size * 1.3 * 188) / 184} role="img" aria-label={`Level ${n} badge, ${locked ? 'locked' : TIER_NAMES[tier]}`}>
          <defs>
            {stops(0, 0, 1, 1, 'm')}
            {stops(1, 1, 0, 0, 'i')}
            <radialGradient id={id + 'f'} cx=".5" cy=".3" r=".9">
              <stop offset="0" stopColor={locked ? '#2c3040' : `hsl(${h} 50% 25%)`} />
              <stop offset="1" stopColor={locked ? '#0f1118' : `hsl(${h} 55% 6%)`} />
            </radialGradient>
            <linearGradient id={id + 't'} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor={m.hi} />
            </linearGradient>
            <linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity=".34" />
              <stop offset=".55" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={id + 'c'} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={GOLD.hi} />
              <stop offset="1" stopColor={GOLD.lo} />
            </linearGradient>
            <linearGradient id={id + 'e'} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={`hsl(${h} 95% 80%)`} />
              <stop offset="1" stopColor={`hsl(${h} 80% 36%)`} />
            </linearGradient>
            <pattern id={id + 'p'} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <rect width="1.2" height="4" fill="#ffffff" fillOpacity=".14" />
            </pattern>
          </defs>

          {tier >= 4 && (
            <g stroke={m.hi} strokeOpacity=".4" strokeWidth="2.2" strokeLinecap="round">
              {Array.from({ length: 16 }, (_, i) => {
                const a = (i * Math.PI) / 8
                return <line key={i} x1={70 + 76 * Math.cos(a)} y1={72 + 76 * Math.sin(a)} x2={70 + 84 * Math.cos(a)} y2={72 + 84 * Math.sin(a)} />
              })}
            </g>
          )}

          {tier >= 2 && (<><g>{wing}</g><g transform="translate(140 0) scale(-1 1)">{wing}</g></>)}

          {tier === 1 && (
            <g fill="none" stroke={m.mid} strokeLinecap="round">
              <path d="M16 112 C-2 94 -4 54 18 34" strokeWidth="5" strokeDasharray="10 5" />
              <path d="M124 112 C142 94 144 54 122 34" strokeWidth="5" strokeDasharray="10 5" />
            </g>
          )}

          {tier >= 3 && (
            <g>
              <path d="M48 10 L53 -8 L62 3 L70 -13 L78 3 L87 -8 L92 10 Z" fill={`url(#${id}c)`} stroke={GOLD.dark} strokeWidth="1.2" strokeLinejoin="round" />
              <circle cx="70" cy="-4" r="2.6" fill={`url(#${id}e)`} />
            </g>
          )}

          <path d={shape} transform="translate(0 4)" fill={m.dark} />
          <path d={shape} fill={`url(#${id}m)`} stroke={m.dark} strokeWidth="2" strokeLinejoin="round" />
          <path d={shape} fill={`url(#${id}p)`} />
          <path d={shape} transform={scale(0.985)} fill="none" stroke="#ffffff" strokeOpacity=".5" strokeWidth="1" />
          <g transform={scale(0.86)}><path d={shape} fill={`url(#${id}i)`} stroke={m.dark} strokeWidth="1.6" strokeLinejoin="round" /></g>
          <g transform={scale(0.76)}>
            <path d={shape} fill={`url(#${id}f)`} stroke="#000000" strokeOpacity=".6" strokeWidth="1.4" strokeLinejoin="round" />
            <path d={shape} fill={`url(#${id}g)`} />
          </g>
          <g transform={scale(0.81)}><path d={shape} fill="none" stroke={m.hi} strokeOpacity=".5" strokeWidth="1" strokeDasharray="1.4 3.2" /></g>

          {!locked && Array.from({ length: stars }, (_, i) => (
            <path key={i} d={star(70 + (i - (stars - 1) / 2) * 12, 37, 5)} fill={`url(#${id}c)`} stroke={GOLD.dark} strokeWidth=".6" />
          ))}
          <text x="70" y="55" textAnchor="middle" fontSize="8.5" fontWeight="700" letterSpacing="3" fill={m.hi} opacity={locked ? 0.45 : 0.85}>LEVEL</text>
          <text x="70" y={locked ? 84 : 91} textAnchor="middle" fontSize={locked ? Math.min(num, 36) : num} fontWeight="900" fill={locked ? '#aab0c2' : `url(#${id}t)`} fillOpacity={locked ? 0.4 : 1} stroke={locked ? 'none' : m.dark} strokeWidth="3" paintOrder="stroke" strokeLinejoin="round">{n}</text>

          {locked ? (
            <g transform="translate(70 109) scale(.8)">
              <path d="M-6 -3 V-7 a6 6 0 0 1 12 0 V-3" fill="none" stroke={`url(#${id}m)`} strokeWidth="3" strokeLinecap="round" />
              <rect x="-9.5" y="-3" width="19" height="15" rx="3" fill={`url(#${id}m)`} stroke={m.dark} strokeWidth=".8" />
              <circle cx="0" cy="4" r="2.2" fill={m.dark} />
              <rect x="-.9" y="4" width="1.8" height="5" rx=".9" fill={m.dark} />
            </g>
          ) : (
            <g>
              <path d="M70 98 L78 104 L74 116 L66 116 L62 104 Z" fill={`url(#${id}e)`} stroke={m.dark} strokeWidth=".9" strokeLinejoin="round" />
              <path d="M70 98 L74 104 L70 107 L66 104 Z" fill="#ffffff" fillOpacity=".6" />
            </g>
          )}

          {ribbon && (
            <g>
              <path d="M8 120 H132 L123 130 L132 140 H8 L17 130 Z" fill={`url(#${id}m)`} stroke={m.dark} strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M12 123 H128 L121 130 L128 137 H12 L19 130 Z" fill={m.dark} fillOpacity=".78" />
              <text x="70" y="133.4" textAnchor="middle" fontSize="9" fontWeight="800" letterSpacing="2.6" fill={m.hi}>{locked ? 'LOCKED' : TIER_NAMES[tier].toUpperCase()}</text>
            </g>
          )}

          {state === 'current' && <path className={styles.spark} d="M26 24 L28.5 31 L35.5 33.5 L28.5 36 L26 43 L23.5 36 L16.5 33.5 L23.5 31 Z" fill="#ffffff" />}
        </svg>
      </span>
      {state === 'done' && <span className={styles.check}><Check size={Math.round(size * 0.17)} strokeWidth={3} /></span>}
    </span>
  )
}