import { Link } from 'react-router-dom'
import { useDashboardData } from '../../hooks/useDashboardData'
import {
  startOfToday,
  countByStatus,
  getDueThisWeek,
  getUpcoming,
  getRecent,
} from './dashboardUtils'
import StatCard from './components/StatCard'
import WeeklyOverview from './components/WeeklyOverview'
import UpcomingDeadlines from './components/UpcomingDeadlines'
import TaskProgress from './components/TaskProgress'
import RecentlyUpdated from './components/RecentlyUpdated'
import EmptyState from './components/EmptyState'
import styles from './Dashboard.module.css'

const USER_NAME = 'Alex' // TODO: comes from Member 1's profile/context later

function Dashboard() {
  const { courses, tasks, loading, error, reload } = useDashboardData()
  const today = startOfToday()

  const heading = (
    <div className={styles.heading}>
      <div>
        <h1>A little focus. A lot of possibility.</h1>
        <p>Welcome back, {USER_NAME}. Let’s make room for what matters.</p>
      </div>
      {/* TODO: open Member 4's "create task" modal. For now it goes to the tasks page */}
      <Link to="/tasks" className={styles.newTask}>
        + New task
      </Link>
    </div>
  )

  // 1) Loading
  if (loading) {
    return (
      <div className={styles.page}>
        {heading}
        <div className={`${styles.skeleton} ${styles.skHero}`} />
        <div className={`${styles.skeleton} ${styles.skStats}`} />
        <div className={`${styles.skeleton} ${styles.skPanels}`} />
      </div>
    )
  }

  // 2) Error
  if (error) {
    return (
      <div className={styles.page}>
        {heading}
        <div className={styles.state}>
          <div className={styles.errorCircle}>
            <i className="bi bi-exclamation-circle" />
          </div>
          <span className={styles.stateLabel}>ERROR</span>
          <h2>A little hiccup. Nothing is lost.</h2>
          <p>We couldn’t load your dashboard. Make sure the server is running and try again.</p>
          <button type="button" onClick={reload}>
            Try again
          </button>
        </div>
      </div>
    )
  }

  // 3) Normal / empty view. Everything is calculated from the data, nothing is hard-coded.
  //    With no data all numbers become 0 and the EmptyState card is shown at the bottom.
  const isEmpty = courses.length === 0 && tasks.length === 0
  const counts = countByStatus(tasks)
  const dueThisWeek = getDueThisWeek(tasks, today)

  return (
    <div className={styles.page}>
      {heading}

      <WeeklyOverview tasks={tasks} dueCount={dueThisWeek.length} today={today} />

      <div className={styles.stats}>
        <StatCard label="Active courses" value={courses.length} caption="This semester" />
        <StatCard label="Total tasks" value={tasks.length} caption="Across all courses" to="/tasks" />
        <StatCard
          label="Completed"
          value={counts.completed}
          caption="Tasks finished so far"
          to="/tasks"
          highlight
        />
        <StatCard label="Due this week" value={dueThisWeek.length} caption="Next 7 days" to="/tasks" />
      </div>

      {isEmpty ? (
        <EmptyState />
      ) : (
        <>
          <div className={styles.panels}>
            <UpcomingDeadlines tasks={getUpcoming(tasks, today)} courses={courses} />
            <TaskProgress counts={counts} total={tasks.length} />
          </div>

          <RecentlyUpdated tasks={getRecent(tasks)} courses={courses} />
        </>
      )}
    </div>
  )
}

export default Dashboard
