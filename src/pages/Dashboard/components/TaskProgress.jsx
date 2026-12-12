import styles from './TaskProgress.module.css'

const RADIUS = 48
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function TaskProgress({ counts, total }) {
  const percent = (value) => (total === 0 ? 0 : (value / total) * 100)
  const completedShare = total === 0 ? 0 : counts.completed / total

  const legend = [
    { label: 'To do', value: counts.todo, className: styles.todo },
    { label: 'In progress', value: counts.inProgress, className: styles.inProgress },
    { label: 'Completed', value: counts.completed, className: styles.completed },
  ]

  return (
    <section className={styles.panel}>
      <h3>Find your flow</h3>

      <div className={styles.top}>
        {/* The ring is drawn from the data: stroke-dasharray = how much of the circle is filled */}
        <div className={styles.ring}>
          <svg width="108" height="108" viewBox="0 0 108 108">
            <circle cx="54" cy="54" r={RADIUS} fill="none" stroke="#eeeef0" strokeWidth="10" />
            <circle
              cx="54"
              cy="54"
              r={RADIUS}
              fill="none"
              stroke="#ff9500"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${CIRCUMFERENCE * completedShare} ${CIRCUMFERENCE}`}
              transform="rotate(-90 54 54)"
            />
          </svg>
          <div className={styles.ringText}>
            <strong>{counts.completed}</strong>
            <span>of {total}</span>
          </div>
        </div>

        <div>
          <p className={styles.caption}>Tasks completed</p>
          <p className={styles.captionSub}>
            A little progress,
            <br />
            every single day.
          </p>
        </div>
      </div>

      <div className={styles.bar}>
        <span className={styles.todo} style={{ width: `${percent(counts.todo)}%` }} />
        <span className={styles.inProgress} style={{ width: `${percent(counts.inProgress)}%` }} />
        <span className={styles.completed} style={{ width: `${percent(counts.completed)}%` }} />
      </div>

      <ul className={styles.legend}>
        {legend.map((item) => (
          <li key={item.label}>
            <span className={`${styles.dot} ${item.className}`} />
            <span className={styles.legendLabel}>{item.label}</span>
            <strong>{item.value}</strong>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TaskProgress
