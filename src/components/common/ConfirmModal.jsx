import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import styles from './ConfirmModal.module.css'

function ConfirmModal({ isOpen, title, message, onConfirm, onCancel }) {
    const confirmButtonRef = useRef(null)

    useEffect(() => {
        if (isOpen) {
            confirmButtonRef.current?.focus()
        }
    }, [isOpen])

    if (!isOpen) return null

    return createPortal(
        <div className={styles.overlay}>
            <div
                className={styles.modal}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
            >
                <h2 id="modal-title">{title}</h2>
                <p>{message}</p>

                <div className={styles.actions}>
                    <button
                        className={styles.cancelButton}
                        type="button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        ref={confirmButtonRef}
                        className={styles.confirmButton}
                        type="button"
                        onClick={onConfirm}
                    >
                        Confirm
                    </button>
                </div>
            </div>
        </div>,
        document.body
    )
}

export default ConfirmModal