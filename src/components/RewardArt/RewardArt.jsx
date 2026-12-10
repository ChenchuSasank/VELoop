import { useId } from 'react'
import styles from './RewardArt.module.css'

function Gems({ id }) {
  const gem = (x, y, s, a, b) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M32 4 L50 13 L58 28 L32 60 L6 28 L14 13 Z" fill={`url(#${id}${a})`} stroke="#0d0e19" strokeWidth="2" strokeLinejoin="round" />
      <path d="M6 28 H58 M14 13 L24 28 L32 4 L40 28 L50 13 M24 28 L32 60 L40 28" fill="none" stroke="#ffffff" strokeOpacity=".55" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M32 4 L40 28 H24 Z" fill="#ffffff" fillOpacity=".3" />
    </g>
  )
  return (
    <svg viewBox="0 0 96 76" role="img" aria-label="Gems">
      <defs>
        <linearGradient id={id + 'a'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9c8ff" /><stop offset="1" stopColor="#6a3fd6" /></linearGradient>
        <linearGradient id={id + 'b'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b8ffe0" /><stop offset="1" stopColor="#1f9d63" /></linearGradient>
        <linearGradient id={id + 'c'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8e8ff" /><stop offset="1" stopColor="#2f78d6" /></linearGradient>
      </defs>
      {gem(0, 18, 0.7, 'b')}{gem(50, 20, 0.66, 'c')}{gem(22, 2, 0.9, 'a')}
    </svg>
  )
}

function Coins({ id }) {
  const coin = (y, top) => (
    <g>
      <ellipse cx="48" cy={y + 8} rx="30" ry="10" fill="#7d5a16" />
      <rect x="18" y={y - 2} width="60" height="10" fill={`url(#${id}s)`} />
      <ellipse cx="48" cy={y - 2} rx="30" ry="10" fill={`url(#${id}t)`} stroke="#7d5a16" strokeWidth="1.5" />
      {top && <text x="48" y={y + 3} textAnchor="middle" fontSize="15" fontWeight="900" fill="#7d5a16">V</text>}
    </g>
  )
  return (
    <svg viewBox="0 0 96 76" role="img" aria-label="VEs">
      <defs>
        <linearGradient id={id + 's'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a9741a" /><stop offset=".5" stopColor="#ffe08a" /><stop offset="1" stopColor="#a9741a" /></linearGradient>
        <radialGradient id={id + 't'} cx=".4" cy=".3" r=".9"><stop offset="0" stopColor="#fff3bf" /><stop offset="1" stopColor="#e0a93a" /></radialGradient>
      </defs>
      {coin(58, false)}{coin(46, false)}{coin(34, false)}{coin(22, true)}
    </svg>
  )
}

function Power({ id }) {
  return (
    <svg viewBox="0 0 96 76" role="img" aria-label="Power-up">
      <defs>
        <radialGradient id={id + 'o'} cx=".4" cy=".3" r=".9"><stop offset="0" stopColor="#c9b8ff" /><stop offset="1" stopColor="#4a2db8" /></radialGradient>
        <linearGradient id={id + 'b'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3bf" /><stop offset="1" stopColor="#f0b93a" /></linearGradient>
      </defs>
      <circle cx="48" cy="38" r="31" fill={`url(#${id}o)`} stroke="#1c1248" strokeWidth="2" />
      <circle cx="48" cy="38" r="31" fill="none" stroke="#ffffff" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="3 5" />
      <path d="M52 10 L32 42 H46 L42 66 L64 32 H50 Z" fill={`url(#${id}b)`} stroke="#5c3d0a" strokeWidth="1.6" strokeLinejoin="round" />
      <ellipse cx="38" cy="20" rx="14" ry="6" fill="#ffffff" fillOpacity=".25" transform="rotate(-25 38 20)" />
    </svg>
  )
}

function Xp({ id }) {
  return (
    <svg viewBox="0 0 96 76" role="img" aria-label="XP">
      <defs><radialGradient id={id + 'x'} cx=".4" cy=".3" r=".9"><stop offset="0" stopColor="#d7c6ff" /><stop offset="1" stopColor="#5b34d1" /></radialGradient></defs>
      <circle cx="48" cy="38" r="30" fill={`url(#${id}x)`} stroke="#1c1248" strokeWidth="2" />
      <circle cx="48" cy="38" r="23" fill="none" stroke="#ffffff" strokeOpacity=".4" strokeWidth="1.5" />
      <text x="48" y="45" textAnchor="middle" fontSize="20" fontWeight="900" fill="#ffffff">XP</text>
      <ellipse cx="38" cy="22" rx="12" ry="5" fill="#ffffff" fillOpacity=".3" transform="rotate(-25 38 22)" />
    </svg>
  )
}

const ART = { gems: Gems, ves: Coins, power: Power, xp: Xp }

export default function RewardArt({ kinds = ['ves'], size = 64, dim = false }) {
  const id = useId().replace(/:/g, '')
  const one = kinds.length === 1
  return (
    <span className={`${styles.art} ${dim ? styles.dim : ''}`} style={{ '--w': size + 'px' }}>
      {kinds.map((k) => { const C = ART[k] || Coins; return <span key={k} className={one ? styles.one : styles.many}><C id={id + k} /></span> })}
    </span>
  )
}