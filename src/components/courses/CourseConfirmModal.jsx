import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import './CourseConfirmModal.css'

function ConfirmModal({
  eyebrow = 'CONFIRMATION',
  title,
  itemName,
  message,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}) {
  const [busy, setBusy] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const cancelRef = useRef(null)

  // الفوكس على زرار الإلغاء أول ما المودال يفتح
  useEffect(() => {
    cancelRef.current.focus()
  }, [])

  // Esc يقفل المودال (إلا لو الحذف شغال)
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && !busy) onCancel()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onCancel, busy])

  const handleConfirm = async () => {
    setBusy(true)
    setErrorMsg('')
    try {
      await onConfirm()
    } catch {
      setErrorMsg('Something went wrong. Please try again.')
      setBusy(false)
    }
  }

  return createPortal(
    <div className="confirm-overlay" onClick={busy ? undefined : onCancel}>
      <div
        className="confirm"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="confirm__eyebrow">{eyebrow}</span>

        <div className="confirm__heading">
          <h2 id="confirm-title">{title}</h2>
          <button
            type="button"
            className="confirm__close"
            onClick={onCancel}
            disabled={busy}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {itemName && <strong className="confirm__item">{itemName}</strong>}
        <p className="confirm__message">{message}</p>

        {errorMsg && <p className="confirm__error">{errorMsg}</p>}

        <div className="confirm__actions">
          <button
            ref={cancelRef}
            type="button"
            className="confirm__btn"
            onClick={onCancel}
            disabled={busy}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className="confirm__btn confirm__btn--danger"
            onClick={handleConfirm}
            disabled={busy}
          >
            {busy ? 'Deleting…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}

export default ConfirmModal