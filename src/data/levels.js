const NAMES = ['Sunrise Start','Coin Valley','Amber Hills','Purple Haze','Silver Lake','Gem Garden','Copper Canyon','Midnight Run','Jade Temple','Frost Peak','Ruby Ridge','Golden Bridge','Misty Woods','Ocean Drift','Desert Gold','Starlight Road','Crystal Cave','Velvet Sky','Emerald Gate','Royal Summit']
const HUES = [35,45,25,265,210,140,20,240,160,195,350,48,120,200,40,225,180,285,150,50]
export const BOOST_UNLOCK = 15

export function levelConfig(n) {
  const i = (n - 1) % 20
  const round = Math.floor((n - 1) / 20)
  const type = n % 3 === 2 ? 'perfects' : 'floors'
  const goal = type === 'floors'
    ? { type, amount: 8 + Math.min(n, 30), label: 'Build the tower. Floors to stack' }
    : { type, amount: 3 + Math.min(Math.floor(n / 3), 8), label: 'Land perfect drops' }
  return {
    n, goal, hue: HUES[i], pattern: i % 4,
    name: NAMES[i] + (round > 0 ? ` ${round + 1}` : ''),
    speed: 0.55 + Math.min(n, 50) * 0.03,
  }
}

const MS = [
  { level: 5, ves: 100 }, { level: 10, gems: 10, ves: 200 },
  { level: 15, power: 'Boost' }, { level: 20, ves: 500 },
  { level: 30, gems: 25 }, { level: 40, ves: 1000 }, { level: 50, gems: 50 },
]

export const rewardText = (r) => [r.gems && `${r.gems} Gems`, r.ves && `${r.ves.toLocaleString()} VEs`, r.power && `New power-up: ${r.power}`].filter(Boolean).join(' + ')
export const rewardKinds = (r) => [r.gems && 'gems', r.ves && 'ves', r.power && 'power'].filter(Boolean)
export const milestones = MS.map((m) => ({ ...m, text: rewardText(m) }))

export function levelReward(n) {
  const m = milestones.find((x) => x.level === n)
  return m ? m.text : `+${20 + n * 2} XP`
}

export function nextMilestone(completed) {
  return milestones.find((m) => m.level > completed) || null
}

export const TIER_NAMES = ['Rookie', 'Challenger', 'Elite', 'Master', 'Legend']
export const levelTier = (n) => Math.min(4, Math.floor((n - 1) / 5))

export function levelDifficulty(n) {
  const score = n < 5 ? 1 : n < 10 ? 2 : n < 20 ? 3 : n < 35 ? 4 : 5
  return { score, label: ['Easy', 'Medium', 'Hard', 'Expert', 'Insane'][score - 1] }
}

export function milestoneProgress(m, completed) {
  const idx = milestones.findIndex((x) => x.level === m.level)
  const prev = idx > 0 ? milestones[idx - 1].level : 0
  const total = m.level - prev
  const done = Math.max(0, Math.min(total, completed - prev))
  return { done, total, pct: Math.round((done / total) * 100), togo: Math.max(0, m.level - completed) }
}