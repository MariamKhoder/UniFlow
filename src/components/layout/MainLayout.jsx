import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import styles from './MainLayout.module.css'

function MainLayout() {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <div className={styles.workspace}>
        <Navbar />
        <main className={styles.content}>
          {/* The current page (Dashboard, Courses...) is rendered here */}
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
