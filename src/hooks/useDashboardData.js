import { useApp } from '../context/AppContext'

// Dashboard reads the same shared data as Courses, Tasks, and Profile.
export function useDashboardData() {
  const { courses, tasks, loading, error, reload } = useApp()
  return { courses, tasks, loading, error, reload }
}
