import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import styles from './MainLayout.module.css'

function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className={styles.shell}>
      <Sidebar isOpen={menuOpen} onNavigate={closeMenu} />
      {menuOpen && (
        <button
          type="button"
          className={styles.backdrop}
          onClick={closeMenu}
          aria-label="Close navigation menu"
        />
      )}
      <div className={styles.workspace}>
        <Navbar onMenuClick={() => setMenuOpen((open) => !open)} />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
