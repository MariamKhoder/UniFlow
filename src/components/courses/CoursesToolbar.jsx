import './CoursesToolbar.css'

function CoursesToolbar({ search, onSearchChange, count, sort, onSortChange }) {
  return (
    <div className="courses-toolbar">
      <label className="courses-toolbar__search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="6" />
          <path d="M15.5 15.5L20 20" />
        </svg>
        <input
          type="text"
          placeholder="Search courses by name or code..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </label>

      <span className="courses-toolbar__count">
        {count} {count === 1 ? 'course' : 'courses'}
      </span>

      <select
        className="courses-toolbar__sort"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="name-asc">Name: A–Z</option>
        <option value="name-desc">Name: Z–A</option>
      </select>
    </div>
  )
}

export default CoursesToolbar