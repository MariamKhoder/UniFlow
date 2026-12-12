import { useState, useRef, useEffect } from 'react'
import './CourseFormModal.css'

const emptyForm = { name: '', code: '', instructor: '', description: '' }

function CourseFormModal({ course = null, onClose, onSubmit }) {
  const isEdit = Boolean(course)

  const [form, setForm] = useState(
    course
      ? {
          name: course.name,
          code: course.code,
          instructor: course.instructor,
          description: course.description ?? '',
        }
      : emptyForm
  )
  const [showError, setShowError] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const nameRef = useRef(null)

  // أول ما المودال يفتح: المؤشر يروح لحقل الاسم
  useEffect(() => {
    nameRef.current.focus()
  }, [])

  // زرار Esc يقفل المودال
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const isMissing = (field) => showError && form[field].trim() === ''

  const handleSubmit = async (e) => {
    e.preventDefault()

    const hasMissing = ['name', 'code', 'instructor'].some(
      (field) => form[field].trim() === ''
    )
    if (hasMissing) {
      setShowError(true)
      return
    }

    setSubmitting(true)
    setSubmitError('')
    try {
      await onSubmit({
        name: form.name.trim(),
        code: form.code.trim(),
        instructor: form.instructor.trim(),
        description: form.description.trim(),
      })
    } catch {
      setSubmitError("We couldn't save your course. Please try again.")
      setSubmitting(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="modal__header">
          <h2 id="course-modal-title">{isEdit ? 'Edit course' : 'Create a course'}</h2>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <form className="modal__form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="course-name">Course name *</label>
            <input
              ref={nameRef}
              id="course-name"
              name="name"
              type="text"
              placeholder="e.g. Human–Computer Interaction"
              value={form.name}
              onChange={handleChange}
              className={isMissing('name') ? 'is-invalid' : ''}
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="course-code">Course code *</label>
              <input
                id="course-code"
                name="code"
                type="text"
                placeholder="e.g. HCI201"
                value={form.code}
                onChange={handleChange}
                className={isMissing('code') ? 'is-invalid' : ''}
              />
            </div>
            <div className="field">
              <label htmlFor="course-instructor">Instructor *</label>
              <input
                id="course-instructor"
                name="instructor"
                type="text"
                placeholder="e.g. Dr. Sarah Mitchell"
                value={form.instructor}
                onChange={handleChange}
                className={isMissing('instructor') ? 'is-invalid' : ''}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="course-description">Description</label>
            <textarea
              id="course-description"
              name="description"
              rows="4"
              placeholder="What is this course about?"
              value={form.description}
              onChange={handleChange}
            />
            <small>A short overview helps you keep the bigger picture in mind.</small>
          </div>

          <hr className="modal__divider" />

           {showError && ['name', 'code', 'instructor'].some((f) => form[f].trim() === '') && (
            <p className="modal__error">Please complete the required fields.</p>
          )}
           {submitError && <p className="modal__error">{submitError}</p>}

          <div className="modal__footer">
            <span>* Required fields</span>
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting
                ? 'Saving…'
                : isEdit
                ? 'Save changes'
                : 'Create course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CourseFormModal