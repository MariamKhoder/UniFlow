import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './CourseCard.css'

function CourseCard({ course, onEdit, onDelete }) {
  const { id, name, code, instructor, description, image } = course
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!menuOpen) return

    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  return (
    <article className="course-card">
      <img
        className="course-card__image"
        src={image || '/images/placeholder.png'}
        alt={name}
      />

      <div className="course-card__body">
        <div className="course-card__top">
          <span className="course-card__code">{code}</span>

          <div className="course-card__menu" ref={menuRef}>
            <button
              type="button"
              className="course-card__more"
              aria-label={`Options for ${name}`}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              ···
            </button>

            {menuOpen && (
              <ul className="course-card__dropdown">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false)
                      onEdit(course)
                    }}
                  >
                    Edit course
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="is-danger"
                    onClick={() => {
                      setMenuOpen(false)
                      onDelete(course)
                    }}
                  >
                    Delete course
                  </button>
                </li>
              </ul>
            )}
          </div>
        </div>

        <h3 className="course-card__title">{name}</h3>
        <p className="course-card__instructor">{instructor}</p>
        <p className="course-card__description">{description}</p>
        <button
          type="button"
          className="course-card__action"
          onClick={() => navigate(`/courses/${id}`)}
        >
          View course ↗
        </button>
      </div>
    </article>
  )
}

export default CourseCard