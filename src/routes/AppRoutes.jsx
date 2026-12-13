import { Routes, Route } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import Dashboard from '../pages/Dashboard/Dashboard'
import NotFound from '../pages/NotFound/NotFound'
import Profile from '../pages/Profile/Profile'
import CoursesPage from '../pages/Courses/CoursesPage'
import CourseDetails from '../pages/CourseDetails/CourseDetails'
import Tasks from '../pages/Tasks/Tasks'
import TaskDetails from '../pages/TaskDetails/TaskDetails'

function AppRoutes() {
  return (
    <Routes>
      {/* Pages that share the Sidebar + Navbar */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/tasks/:id" element={<TaskDetails />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* 404 is outside the layout: the design shows it without the sidebar */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes