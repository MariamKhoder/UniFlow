import { NavLink } from 'react-router-dom'
import logo from '../../assets/logo.svg'
import styles from './Sidebar.module.css'

// One array = one source of truth for the links. Add a link here, it shows up.
// `icon` is a Bootstrap Icons class name: https://icons.getbootstrap.com
const navItems = [
  { to: '/', label: 'Overview', icon: 'bi-grid', end: true },
  { to: '/courses', label: 'My courses', icon: 'bi-book' },
  { to: '/tasks', label: 'All tasks', icon: 'bi-check2-square' },
  { to: '/profile', label: 'Settings', icon: 'bi-gear' },
]

function Sidebar({ isOpen = false, onNavigate }) {
  return (
    <aside
      id="app-sidebar"
      className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}
      aria-label="Main navigation"
    >
      <div className={styles.brand}>
        <img src={logo} alt="" width={40} height={40} />
        <span className={styles.brandName}>UniFlow</span>
      </div>

      <div className={styles.semester}>
        <i className={`bi bi-book ${styles.semesterIcon}`} />
        <div className={styles.semesterText}>
          <strong>Fall semester</strong>
          <span>2026 · 2027</span>
        </div>
        <i className={`bi bi-chevron-down ${styles.chevron}`} />
      </div>

      <nav className={styles.nav}>
        <p className={styles.navTitle}>WORKSPACE</p>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <i className={`bi ${item.icon}`} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.reminder}>
        <strong>A little progress, every single day.</strong>
        <p>Your next big idea starts with one small task</p>
      </div>

      <div className={styles.help}>
        <i className="bi bi-question-circle" />
        <span>Help &amp; getting started</span>
      </div>
    </aside>
  )
}

export default Sidebar
