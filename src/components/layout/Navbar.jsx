import { useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import styles from './Navbar.module.css'

// The title on the left changes with the current URL.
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

function Navbar({ onMenuClick }) {
  const { pathname } = useLocation()
  const { profile } = useApp()
  const displayName = profile?.name?.trim() || 'Your profile'

  return (
    <header className={styles.topbar}>
      <button
        className={styles.menuButton}
        type="button"
        onClick={onMenuClick}
        aria-label="Open navigation menu"
        aria-controls="app-sidebar"
      >
        <i className="bi bi-list" />
      </button>
      <h2 className={styles.title}>{getTitle(pathname)}</h2>
      <div className={styles.user} title={displayName}>
        <span className={styles.userName}>{displayName}</span>
        {/* <i className="bi bi-person-circle" aria-hidden="true" /> */}
      </div>
    </header>
  )
}

export default Navbar
