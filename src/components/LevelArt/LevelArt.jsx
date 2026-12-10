import { levelConfig } from '../../data/levels'
import styles from './LevelArt.module.css'

export default function LevelArt({ n }) {
  const c = levelConfig(n)
  return (
    <div className={`${styles.scene} ${styles['bg' + c.pattern]}`} style={{ '--h': c.hue }} role="img" aria-label={`${c.name} level scene`}>
      <div className={styles.orb} />
      <div className={styles.far} />
      <div className={styles.near} />
      <div className={styles.tower}>
        {[0, 1, 2, 3].map((i) => <i key={i} style={{ '--w': 84 - i * 16, '--bh': (c.hue + n * 7 + i * 7) % 360 }} />)}
      </div>
    </div>
  )
}