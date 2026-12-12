import './CourseSkeleton.css'

function CourseSkeleton({ count = 6 }) {
  return (
    <div className="course-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton skeleton-card__image" />
          <div className="skeleton skeleton-card__line skeleton-card__line--short" />
          <div className="skeleton skeleton-card__line skeleton-card__line--title" />
          <div className="skeleton skeleton-card__line" />
          <div className="skeleton skeleton-card__line skeleton-card__line--medium" />
        </div>
      ))}
    </div>
  )
}

export default CourseSkeleton