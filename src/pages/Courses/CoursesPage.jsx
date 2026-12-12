import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import CourseGrid from '../../components/courses/CourseGrid'
import CourseSkeleton from '../../components/courses/CourseSkeleton'
import CoursesToolbar from '../../components/courses/CoursesToolbar'
import CourseFormModal from '../../components/courses/CourseFormModal'
import CourseConfirmModal from '../../components/courses/CourseConfirmModal'
import StateCard from '../../components/courses/StateCard'
import './CoursesPage.css'

const DEFAULT_COURSE_IMAGE = '/images/placeholder.png'

function CoursesPage() {
  const { courses, loading, error, reload, addItem, updateItem, removeItem } = useApp()

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('name-asc')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [deletingCourse, setDeletingCourse] = useState(null)

  const openCreate = () => {
    setEditingCourse(null)
    setIsFormOpen(true)
  }

  const openEdit = (course) => {
    setEditingCourse(course)
    setIsFormOpen(true)
  }

  const closeForm = () => {
    setIsFormOpen(false)
    setEditingCourse(null)
  }

  const handleCreate = async (data) => {
    await addItem('courses', { ...data, image: DEFAULT_COURSE_IMAGE })
    closeForm()
  }

  const handleUpdate = async (data) => {
    await updateItem('courses', editingCourse.id, data)
    closeForm()
  }

  const handleDelete = async () => {
    await removeItem('courses', deletingCourse.id)
    setDeletingCourse(null)
  }

  const query = search.trim().toLowerCase()
  const visibleCourses = courses
    .filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.code.toLowerCase().includes(query)
    )
    .sort((a, b) =>
      sort === 'name-asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    )

  // الـ error في الـ Context مشترك بين كل العمليات،
  // فبنعرض شاشة الخطأ بس لو التحميل فشل ومفيش كورسات
  const loadFailed = error && courses.length === 0

  let content
  if (loading) {
    content = <CourseSkeleton />
  } else if (loadFailed) {
    content = (
      <StateCard
        variant="error"
        title="A little hiccup. Nothing is lost."
        text="We couldn't load your courses. Check your connection and give it another try."
      >
        <button className="btn-primary" onClick={reload}>
          Try again
        </button>
      </StateCard>
    )
  } else if (courses.length === 0) {
    content = (
      <StateCard
        title="No courses yet"
        text="Add your first course to start organizing your semester."
      >
        <button className="btn-primary" onClick={openCreate}>+ Add course</button>
      </StateCard>
    )
  } else if (visibleCourses.length === 0) {
    content = (
      <StateCard
        icon="search"
        title="No courses match your search"
        text="Try a different name or code, or clear your search to see everything."
      >
        <button className="btn-secondary" onClick={() => setSearch('')}>
          Clear search
        </button>
      </StateCard>
    )
  } else {
    content = (
      <CourseGrid
        courses={visibleCourses}
        onEdit={openEdit}
        onDelete={setDeletingCourse}
      />
    )
  }

  const showToolbar = !loading && !loadFailed && courses.length > 0

  return (
    <section className="courses-page">
      <header className="courses-page__header">
        <div>
          <h1>A place for every subject.</h1>
          <p>Your semester, organized. Keep all your coursework in one place.</p>
        </div>
        <button className="btn-primary" onClick={openCreate}>+ Add course</button>
      </header>

      {showToolbar && (
        <CoursesToolbar
          search={search}
          onSearchChange={setSearch}
          count={visibleCourses.length}
          sort={sort}
          onSortChange={setSort}
        />
      )}

      {content}

      {isFormOpen && (
        <CourseFormModal
          course={editingCourse}
          onClose={closeForm}
          onSubmit={editingCourse ? handleUpdate : handleCreate}
        />
      )}

      {deletingCourse && (
        <CourseConfirmModal
          eyebrow="DELETE COURSE"
          title="Delete this course?"
          itemName={`${deletingCourse.code} · ${deletingCourse.name}`}
          message="This will permanently remove the selected course and its associated tasks. This action can't be undone."
          confirmLabel="Delete course"
          cancelLabel="Keep course"
          onConfirm={handleDelete}
          onCancel={() => setDeletingCourse(null)}
        />
      )}
    </section>
  )
}

export default CoursesPage