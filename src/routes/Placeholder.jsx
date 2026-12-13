// TEMPORARY (Member 2): stands in for pages owned by other members.
// At merge time, delete this file and import their real pages in App.jsx.
import { useParams } from 'react-router-dom'
// import Badge from '../components/common/Badge'
// import Loader from '../components/common/Loader'
// import ErrorMessage from '../components/common/ErrorMessage'
// import EmptyState from '../components/common/EmptyState'

function Placeholder({ title }) {
  const { id } = useParams()
  return (
    <div style={{ padding: 24 }}>
      <h1>{title}</h1>
      {id && <p>id from URL: {id}</p>}
    </div>
  )
}

export default Placeholder
