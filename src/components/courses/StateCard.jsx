import './StateCard.css'

const icons = {
  book: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 5h7q2 0 2 2v12q0-1.5-2-1.5H3zM21 5h-7q-2 0-2 2v12q0-1.5 2-1.5h7z" />
    </svg>
  ),
  alert: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V13M12 16.5v.1" />
    </svg>
  ),
   search: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="6" />
      <path d="M15.5 15.5L20 20" />
    </svg>
  ),
}

function StateCard({ variant = 'empty', icon, title, text, children }) {
  return (
    <div className={`state-card state-card--${variant}`}>
      <div className="state-card__icon">
        {icons[icon ?? (variant === 'error' ? 'alert' : 'book')]}
      </div>
      {variant === 'error' && <span className="state-card__eyebrow">ERROR</span>}
      <h2 className="state-card__title">{title}</h2>
      <p className="state-card__text">{text}</p>
      <div className="state-card__actions">{children}</div>
    </div>
  )
}

export default StateCard