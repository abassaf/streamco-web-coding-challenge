import { createPortal } from 'react-dom'
import { useFavouritesContext } from '../../utils/FavouritesContext'
import styles from './Toast.module.css'

export function ToastContainer() {
  const { toasts, dismissToast } = useFavouritesContext()

  return createPortal(
    <div className={styles.container} aria-live="polite" aria-atomic="false">
      {toasts.map((toast) => (
        <div key={toast.id} className={styles.toast} role="status">
          <span>{toast.message}</span>
          <button
            className={styles.closeBtn}
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      ))}
    </div>,
    document.body,
  )
}
