import { useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'

// The title on the left changes with the current URL
const titles = {
  '/': 'Overview',
  '/courses': 'My courses',
  '/tasks': 'All tasks',
  '/profile': 'Profile & settings',
}

function getTitle(pathname) {
  if (titles[pathname]) return titles[pathname]
  if (pathname.startsWith('/courses/')) return 'Course details'
  if (pathname.startsWith('/tasks/')) return 'Task details'
  return ''
}

function Navbar() {
  const { pathname } = useLocation()

  return (
    <header className={styles.topbar}>
      <h2 className={styles.title}>{getTitle(pathname)}</h2>
      <button className={styles.user} type="button">
        Alex
        <i className="bi bi-chevron-down" />
      </button>
    </header>
  )
}

export default Navbar
