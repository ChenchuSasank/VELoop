import { createContext, useContext, useState, useEffect } from 'react'
import { milestones } from '../data/levels'

const Ctx = createContext(null)
const KEY = 'veloopProgress'
const fresh = { unlocked: 1, stars: {}, xp: 0, ves: 0, gems: 0, claimed: {} }

export function ProgressProvider({ children }) {
  const [p, setP] = useState(() => { try { return { ...fresh, ...JSON.parse(localStorage.getItem(KEY)) } } catch { return fresh } })
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(p)) }, [p])

  const complete = (n, stars, ves = 0) => setP((o) => ({
    ...o,
    unlocked: Math.max(o.unlocked, n + 1),
    stars: { ...o.stars, [n]: Math.max(o.stars[n] || 0, stars) },
    xp: o.xp + (o.stars[n] ? 0 : 20 + n * 2),
    ves: (o.ves || 0) + (o.stars[n] ? 0 : ves),
  }))

  const claim = (level) => setP((o) => {
    const m = milestones.find((x) => x.level === level)
    if (!m || o.unlocked - 1 < level || o.claimed[level]) return o
    return { ...o, ves: (o.ves || 0) + (m.ves || 0), gems: (o.gems || 0) + (m.gems || 0), claimed: { ...o.claimed, [level]: true } }
  })

  const reset = () => setP(fresh)
  const completed = p.unlocked - 1
  const claimable = milestones.filter((m) => completed >= m.level && !p.claimed[m.level])
  return <Ctx.Provider value={{ ...p, completed, claimable, complete, claim, reset }}>{children}</Ctx.Provider>
}
export const useProgress = () => useContext(Ctx)