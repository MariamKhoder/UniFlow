import { Link } from 'react-router-dom'
import { statusMessage, timeAgo ,normalizeStatus} from '../dashboardUtils'
import styles from './RecentlyUpdated.module.css'

function RecentlyUpdated({ tasks, courses }) {
  return (
    <section className={styles.panel}>
      <h3>Recently updated</h3>
      <div className={styles.list}>
        {tasks.map((task) => {
          const course = courses.find((c) => c.id === task.courseId)
          return (
            <Link key={task.id} to={`/tasks/${task.id}`} className={styles.item}>
              <p>{task.title}</p>
              <span>
                {course?.code} · {statusMessage[normalizeStatus(task.status)]} · {timeAgo(task.updatedAt)}
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export default RecentlyUpdated
