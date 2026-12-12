import { Link } from 'react-router-dom'
import { formatDueDate } from '../Dashboard/dashboardUtils'
import styles from './Tasks.module.css'

function TaskCard({ task, course, statuses, onStatusChange, onEdit, onDelete }) {
  return (
    <article
      className={styles.card}
      draggable
      // remember which task is being dragged
      onDragStart={(e) => e.dataTransfer.setData('text/plain', task.id)}
    >
      <div className={styles.cardTop}>
        <Link to={`/tasks/${task.id}`} className={styles.title} draggable={false}>
          {task.title}
        </Link>
        <span className={`${styles.badge} ${styles[task.priority]}`}>{task.priority}</span>
      </div>

      <p className={styles.description}>{task.description}</p>

      <div className={styles.meta}>
        <span className={styles.course}>{course?.code}</span>
        <span>{formatDueDate(task.dueDate)}</span>
      </div>

      <div className={styles.cardActions}>
        <select
          aria-label="Move task"
          className={styles.select}
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          {statuses.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>

        <div>
          <Link to={`/tasks/${task.id}`} className={styles.textButton}>
            Details
          </Link>
          <button type="button" className={styles.textButton} onClick={() => onEdit(task)}>
            Edit
          </button>
          <button type="button" className={`${styles.textButton} ${styles.danger}`} onClick={() => onDelete(task)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  )
}

export default TaskCard
