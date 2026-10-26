import styles from './TextField.module.css'

export function TextField({ id, label, error, as: Input = 'input', ...inputProps }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <Input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...inputProps} />
      {error && <p className={styles.error} id={`${id}-error`} role="alert">{error}</p>}
    </div>
  )
}
