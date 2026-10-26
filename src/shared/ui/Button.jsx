import styles from './Button.module.css'

/** Reusable action button. Feature logic is supplied through onClick/onSubmit. */
export function Button({ children, type = 'button', variant = 'primary', disabled = false, ...props }) {
  return (
    <button
      className={`${styles.button} ${styles[variant] || ''}`}
      type={type}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
