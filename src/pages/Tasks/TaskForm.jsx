import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import styles from './Tasks.module.css'

// The same form is used for "new" and "edit": a task with an id means edit
function TaskForm({ task, courses, statuses, onSave, onClose }) {
  const titleRef = useRef(null)
  const [saving, setSaving] = useState(false)
  const [values, setValues] = useState({
    title: task.title || '',
    description: task.description || '',
    courseId: task.courseId || courses[0]?.id || '',
    dueDate: task.dueDate || '',
    priority: task.priority || 'Medium',
    status: task.status || 'To Do',
  })

  // focus the title input when the form opens
  useEffect(() => {
    titleRef.current.focus()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault() // stop the page from reloading
    if (!values.title.trim()) return
    setSaving(true)
    await onSave({ ...values, title: values.title.trim() })
    setSaving(false)
  }

  // createPortal draws the modal directly inside <body>
  return createPortal(
    <div className={styles.overlay}>
      <form className={styles.modal} onSubmit={handleSubmit}>
        <h2>{task.id ? 'Edit Task' : 'New Task'}</h2>

        <label>
          Title *
          <input ref={titleRef} name="title" className={styles.input} value={values.title} onChange={handleChange} required />
        </label>

        <label>
          Description
          <textarea name="description" rows={3} className={styles.input} value={values.description} onChange={handleChange} />
        </label>

        <div className={styles.row}>
          <label>
            Course *
            <select name="courseId" className={styles.input} value={values.courseId} onChange={handleChange} required>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.code} – {course.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Due date *
            <input type="date" name="dueDate" className={styles.input} value={values.dueDate} onChange={handleChange} required />
          </label>

          <label>
            Priority
            <select name="priority" className={styles.input} value={values.priority} onChange={handleChange}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>

          <label>
            Status
            <select name="status" className={styles.input} value={values.status} onChange={handleChange}>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </label>
        </div>

        <div className={styles.formActions}>
          <button type="button" className={styles.textButton} onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={styles.button} disabled={saving}>
            {saving ? 'Saving...' : task.id ? 'Save Changes' : 'Create Task'}
          </button>
        </div>
      </form>
    </div>,
    document.body,
  )
}

export default TaskForm
