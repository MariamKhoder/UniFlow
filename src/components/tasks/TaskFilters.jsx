import styles from './TaskFilters.module.css'

function TaskFilters({ filters, courses, onChange, onClear }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    onChange({ ...filters, [name]: value })
  }

  return (
    <div className={styles.bar}>
      <input
        className={`${styles.field} ${styles.search}`}
        type="search"
        name="search"
        placeholder="Search tasks by title..."
        value={filters.search}
        onChange={handleChange}
      />

      <select className={styles.field} name="status" value={filters.status} onChange={handleChange}>
        <option value="">All statuses</option>
        <option>To Do</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <select className={styles.field} name="priority" value={filters.priority} onChange={handleChange}>
        <option value="">All priorities</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <select className={styles.field} name="courseId" value={filters.courseId} onChange={handleChange}>
        <option value="">All courses</option>
        {courses.map((course) => (
          <option key={course.id} value={course.id}>
            {course.name}
          </option>
        ))}
      </select>

      <select className={styles.field} name="sort" value={filters.sort} onChange={handleChange}>
        <option value="asc">Due date: nearest</option>
        <option value="desc">Due date: farthest</option>
      </select>

      <button type="button" className={styles.field} onClick={onClear}>
        Clear filters
      </button>
    </div>
  )
}

export default TaskFilters