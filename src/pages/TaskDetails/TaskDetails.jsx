import { Link, useParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import Badge from '../../components/common/Badge'
import Loader from '../../components/common/Loader'
import ErrorMessage from '../../components/common/ErrorMessage'
import EmptyState from '../../components/common/EmptyState'
import { formatDueDate } from '../Dashboard/dashboardUtils'
import styles from './TaskDetails.module.css'

function TaskDetails() {
  const { id } = useParams()
  const { tasks, courses, loading, error, reload } = useApp()

  if (loading) return <Loader rows={6} />

  if (error && tasks.length === 0) {
    return <ErrorMessage message="We couldn't load this task." onRetry={reload} />
  }

  const task = tasks.find((t) => t.id === id)

  if (!task) {
    return (
      <EmptyState title="Task not found" text="This task may have been deleted.">
        <Link to="/tasks">Back to all tasks</Link>
      </EmptyState>
    )
  }

  const course = courses.find((c) => c.id === task.courseId)

  return (
    <div>
      <Link to="/tasks" className={styles.back}>
        ← Back to all tasks
      </Link>

      <h1>{task.title}</h1>

      <div className={styles.layout}>
        <section className={styles.card}>
          <h2>About this task</h2>
          <p>{task.description || 'No description yet.'}</p>
        </section>

        <aside className={styles.card}>
          <h2>Details</h2>

          <dl className={styles.details}>
            <dt>Status</dt>
            <dd>
              <Badge value={task.status} />
            </dd>

            <dt>Priority</dt>
            <dd>
              <Badge value={task.priority} />
            </dd>

            <dt>Due date</dt>
            <dd>{formatDueDate(task.dueDate)}</dd>

            <dt>Course</dt>
            <dd>
              {course ? <Link to={`/courses/${course.id}`}>{course.name}</Link> : 'No course'}
            </dd>

            <dt>Last updated</dt>
            <dd>{task.updatedAt ? new Date(task.updatedAt).toLocaleString() : '-'}</dd>
          </dl>
        </aside>
      </div>
    </div>
  )
}

export default TaskDetails