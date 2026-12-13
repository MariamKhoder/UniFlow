import StateCard from '../courses/StateCard'
import styles from './StateButton.module.css'

function ErrorMessage({ message, onRetry }) {
  return (
    <StateCard variant="error" title="A little hiccup. Nothing is lost." text={message}>
      {onRetry && (
        <button type="button" className={styles.button} onClick={onRetry}>
          Try again
        </button>
      )}
    </StateCard>
  )
}

export default ErrorMessage