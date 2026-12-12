import { Link } from 'react-router-dom'
import { parseDate, formatDueDate } from '../dashboardUtils'
import styles from './UpcomingDeadlines.module.css'

function UpcomingDeadlines({ tasks, courses }) {
  return (
    <section className={styles.panel}>
      <div className={styles.header}>
        <h3>Coming up next</h3>
        <Link to="/tasks" className={styles.viewAll}>
          View all tasks →
        </Link>
      </div>

      {tasks.length === 0 && <p className={styles.empty}>No upcoming deadlines. Enjoy the calm.</p>}

      {tasks.map((task) => {
        const course = courses.find((c) => c.id === task.courseId)
        const due = parseDate(task.dueDate)
        return (
          <Link key={task.id} to={`/tasks/${task.id}`} className={styles.row}>
            <div className={styles.date}>
              <strong>{due.getDate()}</strong>
              <span>{due.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}</span>
            </div>

            <div className={styles.info}>
              <p>{task.title}</p>
              <span>{course?.name}</span>
            </div>

            <div className={styles.meta}>
              <span className={`${styles.badge} ${styles[task.priority]}`}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>
              <span>{formatDueDate(task.dueDate)}</span>
            </div>
          </Link>
        )
      })}
    </section>
  )
}

export default UpcomingDeadlines
