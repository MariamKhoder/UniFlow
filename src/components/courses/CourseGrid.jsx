import CourseCard from './CourseCard'
import './CourseGrid.css'

function CourseGrid({ courses, onEdit, onDelete }) {
  return (
    <div className="course-grid">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default CourseGrid