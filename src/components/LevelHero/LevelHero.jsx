import { useState, useEffect } from 'react'
import { Zap, ClipboardList, Flame, Info } from 'lucide-react'
import { levelConfig } from '../../data/levels'
import shared from '../../styles/shared.module.css'
import LevelBadge from '../LevelBadge/LevelBadge'
import styles from './LevelHero.module.css'

export default function LevelHero({ level, name, xp, sub, pct, barText, user }) {
  const [animate, setAnimate] = useState(false)
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 100); return () => clearTimeout(t) }, [])

  return (
    <section className={`${shared.card} ${styles.hero}`} style={{ '--h': levelConfig(level).hue }} aria-label="Current level">
      <div className={styles.top}>
        <div className={styles.badgeWrap}><LevelBadge n={level} size={130} state="current" ribbon /></div>
        <div className={styles.info}>
          <span className={styles.eyebrow}>Level {level}</span>
          <div className={styles.name}>{name}</div>
          <div className={styles.xp}>{xp.toLocaleString()}<small>XP</small></div>
        </div>
      </div>

      <p className={styles.sub}>
        {sub}
        <span title="Your level is the game level you are on. Win a level to earn XP and unlock the next one. Reward values are demo values."> <Info size={14} /></span>
      </p>

      <div className={shared.bar} role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
        <div className={shared.fill} style={{ width: animate ? pct + '%' : '0%' }} />
      </div>
      <div className={styles.barText}>{barText}</div>

      <h3 className={styles.boostTitle}><Zap size={16} /> Today's Boost</h3>
      <div className={styles.boost}>
        <div><Zap size={20} color="#a58bff" /><b>{user.xpToday} XP</b><small>XP Earned</small></div>
        <div><ClipboardList size={20} color="#e8b84a" /><b>{user.tasksDone} / {user.tasksTotal}</b><small>Tasks Done</small></div>
        <div><Flame size={20} color="#ff8a3d" /><b>{user.streak} Days</b><small>Streak</small></div>
      </div>
    </section>
  )
}