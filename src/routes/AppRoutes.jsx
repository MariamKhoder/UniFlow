import { Routes, Route } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import Dashboard from '../pages/Dashboard/Dashboard'
import NotFound from '../pages/NotFound/NotFound'
import Profile from '../pages/Profile/Profile'
import CoursesPage from '../pages/Courses/CoursesPage'
import Tasks from '../pages/Tasks/Tasks'
import Placeholder from './Placeholder'

function AppRoutes() {
  return (
    <Routes>
      {/* Pages that share the Sidebar + Navbar */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />

        {/* TODO at merge: replace Placeholder with the real pages from the other members */}
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:id" element={<Placeholder title="Course Details" />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/tasks/:id" element={<Placeholder title="Task Details" />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* 404 is outside the layout: the design shows it without the sidebar */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes
