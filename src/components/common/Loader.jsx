import styles from './Loader.module.css'

function Loader({ rows = 4 }) {
  return (
    <div className={styles.box} role="status" aria-label="Loading">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className={styles.line} />
      ))}
    </div>
  )
}

export default Loader