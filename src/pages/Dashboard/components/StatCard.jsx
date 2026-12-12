import { Link } from 'react-router-dom'
import styles from './StatCard.module.css'

// One reusable card used 4 times: label + big number + caption
function StatCard({ label, value, caption, to, highlight = false }) {
  const className = highlight ? `${styles.card} ${styles.highlight}` : styles.card
  const content = (
    <>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
      <span className={styles.caption}>{caption}</span>
    </>
  )

  // If it has a link it becomes clickable, otherwise it is a normal div
  return to ? (
    <Link to={to} className={className}>
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  )
}

export default StatCard
