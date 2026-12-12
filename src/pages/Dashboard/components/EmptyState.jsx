import { Link } from 'react-router-dom'
import styles from './EmptyState.module.css'

// Shown when there are no courses and no tasks yet (new semester)
function EmptyState() {
  return (
    <section className={styles.empty}>
      <div className={styles.circle}>
        <i className={`bi bi-book ${styles.icon}`} />
      </div>
      <h2>Your semester starts here</h2>
      <p>Add a course, then plan your first task. Small steps, steady progress.</p>
      <div className={styles.actions}>
        {/* TODO: open the "create course" / "create task" modals from Members 3 and 4 */}
        <Link to="/courses" className={styles.primary}>
          +&nbsp; Add course
        </Link>
        <Link to="/tasks" className={styles.secondary}>
          +&nbsp; New task
        </Link>
      </div>
    </section>
  )
}

export default EmptyState
