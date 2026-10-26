import { Button } from '../../../../shared/ui/Button'
import { TextField } from '../../../../shared/ui/TextField'
import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import { useAuthViewModel } from '../viewmodels/useAuthViewModel'
import styles from './LoginView.module.css'
import { APP_SETTINGS } from '../../../../shared/config/AppSettings'

export function LoginView() {
  const auth = useAuthViewModel()
  const registering = auth.mode === 'register'

  return (
    <StorePageLayout>
      <main className={styles.page}>
        <section className={styles.panel} aria-labelledby="auth-title">
          <p className={styles.eyebrow}>{APP_SETTINGS.app.name}</p>
          <h1 id="auth-title">{registering ? 'Crie sua conta' : 'Boas-vindas de volta'}</h1>
          <p className={styles.description}>
            {registering ? 'Cadastre-se para acompanhar seus achados favoritos.' : 'Entre para acompanhar seus pedidos e favoritos.'}
          </p>

          <form className={styles.form} onSubmit={auth.submit} noValidate>
            {registering && <TextField id="name" name="name" autoComplete="name" label="Nome" value={auth.values.name} error={auth.fieldErrors.name} onChange={event => auth.updateField('name', event.target.value)} />}
            <TextField id="email" name="email" type="email" autoComplete="email" label="E-mail" value={auth.values.email} error={auth.fieldErrors.email} onChange={event => auth.updateField('email', event.target.value)} />
            <TextField id="password" name="password" type="password" autoComplete={registering ? 'new-password' : 'current-password'} label="Senha" value={auth.values.password} error={auth.fieldErrors.password} onChange={event => auth.updateField('password', event.target.value)} />
            {registering && <TextField id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" label="Confirme sua senha" value={auth.values.confirmPassword} error={auth.fieldErrors.confirmPassword} onChange={event => auth.updateField('confirmPassword', event.target.value)} />}

            {auth.error && <p className={styles.feedbackError} role="alert">{auth.error}</p>}
            {auth.notice && <p className={styles.feedbackNotice} role="status">{auth.notice}</p>}

            <Button type="submit" disabled={auth.isSubmitting}>
              {auth.isSubmitting ? 'Aguarde…' : registering ? 'Criar conta' : 'Entrar'}
            </Button>
          </form>

          {!registering && (
            <>
              <div className={styles.separator}><span>ou</span></div>
              <Button variant="secondary" disabled={auth.isSubmitting} onClick={auth.signInWithGoogle}>
                <span aria-hidden="true">G</span> Continuar com Google
              </Button>
            </>
          )}

          <p className={styles.switchMode}>
            {registering ? 'Já tem uma conta?' : 'Ainda não tem uma conta?'}{' '}
            <button type="button" onClick={() => auth.changeMode(registering ? 'login' : 'register')}>
              {registering ? 'Entrar' : 'Criar conta'}
            </button>
          </p>
        </section>
      </main>
    </StorePageLayout>
  )
}
