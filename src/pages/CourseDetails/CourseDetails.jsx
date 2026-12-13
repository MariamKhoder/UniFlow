import { Link, useParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import Badge from '../../components/common/Badge'
import Loader from '../../components/common/Loader'
import ErrorMessage from '../../components/common/ErrorMessage'
import EmptyState from '../../components/common/EmptyState'
import { formatDueDate } from '../Dashboard/dashboardUtils'
import styles from './CourseDetails.module.css'

function CourseDetails() {
  const { id } = useParams()
  const { courses, tasks, loading, error, reload } = useApp()

  if (loading) return <Loader rows={6} />

  if (error && courses.length === 0) {
    return <ErrorMessage message="We couldn't load this course." onRetry={reload} />
  }

  const course = courses.find((c) => c.id === id)

  if (!course) {
    return (
      <EmptyState title="Course not found" text="This course may have been deleted.">
        <Link to="/courses">Back to my courses</Link>
      </EmptyState>
    )
  }

  const courseTasks = tasks.filter((task) => task.courseId === id)
  const completed = courseTasks.filter((task) => task.status === 'Completed').length

  return (
    <div>
      <Link to="/courses" className={styles.back}>
        ← Back to my courses
      </Link>

      <section className={styles.card}>
        <span className={styles.code}>{course.code}</span>
        <h1>{course.name}</h1>
        <p>{course.instructor}</p>
        <p>{course.description}</p>
        <p>
          {courseTasks.length} tasks · {completed} completed
        </p>
        <progress className={styles.progress} value={completed} max={courseTasks.length || 1} />
      </section>

      {courseTasks.length === 0 ? (
        <EmptyState title="No tasks for this course yet" text="Tasks you add to it will show here." />
      ) : (
        <section className={styles.card}>
          <h2>Course tasks</h2>
          {courseTasks.map((task) => (
            <div key={task.id} className={styles.row}>
              <Link to={`/tasks/${task.id}`} className={styles.title}>
                {task.title}
              </Link>
              <Badge value={task.priority} />
              <span>{formatDueDate(task.dueDate)}</span>
              <Badge value={task.status} />
            </div>
          ))}
        </section>
      )}
    </div>
  )
}

export default CourseDetails