import { Link } from 'react-router-dom'
import logo from '../../assets/logo.svg'
import mascot from '../../assets/not-found-mascot.png'
import styles from './NotFound.module.css'

function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.surface}>
        <header className={styles.nav}>
          <img src={logo} alt="" width={40} height={40} />
          <span className={styles.brand}>UniFlow</span>
        </header>

        <main className={styles.content}>
          <img className={styles.mascot} src={mascot} alt="Lost orange mascot holding a 404 sign" />
          <span className={styles.label}>ERROR 404 · PAGE NOT FOUND</span>
          <h1 className={styles.title}>
            Uh-oh… I think I took
            <br />a wrong turn.
          </h1>
          <p className={styles.text}>Let’s get you back to where the good things are.</p>
          <Link to="/" className={styles.button}>
            Go Back to overview →
          </Link>
        </main>
      </div>
    </div>
  )
}

export default NotFound