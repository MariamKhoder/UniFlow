import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import ConfirmModal from '../../components/common/ConfirmModal'
import TaskFilters from '../../components/tasks/TaskFilters'
import TaskCard from './TaskCard'
import TaskForm from './TaskForm'
import styles from './Tasks.module.css'

const COLUMNS = ['To Do', 'In Progress', 'Completed']
const EMPTY_FILTERS = { search: '', status: '', priority: '', courseId: '', sort: 'asc' }

function Tasks() {
  // shared data and API functions come from the Context
  const { tasks, courses, loading, error, reload, addItem, updateItem, removeItem } = useApp()

  const [formData, setFormData] = useState(null) // null = form is closed
  const [taskToDelete, setTaskToDelete] = useState(null) // null = modal is closed
  const [message, setMessage] = useState('')
  const [filters, setFilters] = useState(EMPTY_FILTERS) // search, filter and sort values

  // show a message, then hide it after 2.5 seconds
  const notify = (text) => {
    setMessage(text)
    setTimeout(() => setMessage(''), 2500)
  }

  // CREATE and UPDATE
  const saveTask = async (values) => {
    try {
      if (formData.id) {
        await updateItem('tasks', formData.id, values)
        notify('Task updated.')
      } else {
        await addItem('tasks', { ...values, updatedAt: new Date().toISOString() })
        notify('Task created.')
      }
      setFormData(null)
    } catch {
      notify('Could not save the task.')
    }
  }

  // UPDATE status (used by the dropdown and by drag and drop)
  const changeStatus = async (id, status) => {
    const task = tasks.find((t) => t.id === id)
    if (!task || task.status === status) return
    try {
      await updateItem('tasks', id, { status })
      notify(`Moved to ${status}.`)
    } catch {
      notify('Could not update the status.')
    }
  }

  // DELETE
  const deleteTask = async () => {
    const { id } = taskToDelete
    setTaskToDelete(null) // close first, so Confirm can't be clicked twice
    try {
      await removeItem('tasks', id)
      notify('Task deleted.')
    } catch {
      notify('Could not delete the task.')
    }
  }

  const openNewTask = (status) => setFormData({ status })

  // search + filter, then sort by due date
  const searchText = filters.search.trim().toLowerCase()

  const visibleTasks = tasks
    .filter(
      (task) =>
        task.title.toLowerCase().includes(searchText) &&
        (!filters.status || task.status === filters.status) &&
        (!filters.priority || task.priority === filters.priority) &&
        (!filters.courseId || task.courseId === filters.courseId)
    )
    .sort((a, b) =>
      filters.sort === 'asc'
        ? a.dueDate.localeCompare(b.dueDate)
        : b.dueDate.localeCompare(a.dueDate)
    )

  if (loading) {
    return <p className={styles.state}>Loading tasks...</p>
  }

  // full error page only when we have nothing to show
  if (error && tasks.length === 0) {
    return (
      <div className={styles.state}>
        <p>{error}</p>
        <button type="button" className={styles.button} onClick={reload}>
          Try again
        </button>
      </div>
    )
  }

  return (
    <div>
      <header className={styles.header}>
        <div>
          <h1 className={styles.heading}>Tasks</h1>
          <p className={styles.subheading}>Make space for progress.</p>
        </div>
        <button type="button" className={styles.button} onClick={() => openNewTask('To Do')}>
          + Add Task
        </button>
      </header>

      {message && (
        <p className={styles.message} role="status">
          {message}
        </p>
      )}

      <TaskFilters
        filters={filters}
        courses={courses}
        onChange={setFilters}
        onClear={() => setFilters(EMPTY_FILTERS)}
      />

      <div className={styles.board}>
        {COLUMNS.map((column) => {
          const columnTasks = visibleTasks.filter((task) => task.status === column)

          return (
            <section
              key={column}
              className={styles.column}
              onDragOver={(e) => e.preventDefault()} // allows dropping here
              onDrop={(e) => {
                e.preventDefault()
                changeStatus(e.dataTransfer.getData('text/plain'), column)
              }}
            >
              <div className={styles.columnHeader}>
                <h2 className={styles.columnTitle}>
                  {column}
                  <span className={styles.count}>{columnTasks.length}</span>
                </h2>
                <button type="button" className={styles.textButton} onClick={() => openNewTask(column)}>
                  + Add
                </button>
              </div>

              {columnTasks.length === 0 ? (
                <p className={styles.empty}>Drop a task here</p>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    course={courses.find((course) => course.id === task.courseId)}
                    statuses={COLUMNS}
                    onStatusChange={changeStatus}
                    onEdit={setFormData}
                    onDelete={setTaskToDelete}
                  />
                ))
              )}
            </section>
          )
        })}
      </div>

      {formData && (
        <TaskForm
          task={formData}
          courses={courses}
          statuses={COLUMNS}
          onSave={saveTask}
          onClose={() => setFormData(null)}
        />
      )}

      <ConfirmModal
        isOpen={taskToDelete !== null}
        title="Delete Task?"
        message={`Delete "${taskToDelete?.title}"? This action cannot be undone.`}
        onConfirm={deleteTask}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  )
}

export default Tasks