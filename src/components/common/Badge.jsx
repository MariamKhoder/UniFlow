import styles from './Badge.module.css'

const variants = {
  High: 'high',
  Medium: 'medium',
  Low: 'low',
  'To Do': 'todo',
  'In Progress': 'progress',
  Completed: 'completed',
}

function Badge({ value }) {
  return (
    <span className={`${styles.badge} ${styles[variants[value]]}`}>
      {value}
    </span>
  )
}

export default Badge