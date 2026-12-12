import { getWeekDays, isSameDay, parseDate } from '../dashboardUtils'
import heroImage from '../../../assets/dashboard-hero.png'
import styles from './WeeklyOverview.module.css'

const letters = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

function WeeklyOverview({ tasks, dueCount, today }) {
  const days = getWeekDays(today)

  return (
    <section className={styles.overview}>
      <div className={styles.text}>
        <div>
          <p className={styles.eyebrow}>YOUR WEEK, AT A GLANCE</p>
          <h2 className={styles.title}>
            Small steps. <span>Steady progress.</span>
          </h2>
          <p className={styles.sub}>
            {dueCount} {dueCount === 1 ? 'deadline' : 'deadlines'} this week.{' '}
            {dueCount === 0 ? 'Enjoy the calm.' : 'You’ve got this.'}
          </p>
        </div>

        <div className={styles.days}>
          {days.map((day, i) => {
            const hasDeadline = tasks.some(
              (t) => t.status !== 'completed' && isSameDay(parseDate(t.dueDate), day),
            )
            const isToday = isSameDay(day, today)
            return (
              <div
                key={day.toISOString()}
                className={isToday ? `${styles.day} ${styles.today}` : styles.day}
              >
                <span>{letters[i]}</span>
                <strong>{day.getDate()}</strong>
                <span>{hasDeadline ? '•' : '–'}</span>
              </div>
            )
          })}
        </div>
      </div>

      <img className={styles.hero} src={heroImage} alt="Students collaborating" />
    </section>
  )
}

export default WeeklyOverview
