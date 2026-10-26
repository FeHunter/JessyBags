import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import { Button } from '../../../../shared/ui/Button'
import { paths } from '../../../../app/router/paths'
import { useAccountViewModel } from '../viewmodels/useAccountViewModel'
import { AddressForm, ProfileForm } from './components/AccountForms'
import styles from './AccountView.module.css'

function AccountDialog({ title, open, onClose, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal()
    if (!open && ref.current?.open) ref.current.close()
  }, [open])

  return <dialog ref={ref} className={styles.dialog} aria-labelledby="account-dialog-title" onCancel={event => { event.preventDefault(); onClose() }} onClose={onClose}>
    <header className={styles.dialogHeader}>
      <h2 id="account-dialog-title">{title}</h2>
      <button type="button" aria-label="Fechar" onClick={onClose}>×</button>
    </header>
    {children}
  </dialog>
}

export function AccountView() {
  const account = useAccountViewModel()

  if (account.isLoading) return <StorePageLayout><p className={styles.status} role="status">Carregando sua conta…</p></StorePageLayout>
  if (account.error) return <StorePageLayout><main className={styles.status} role="alert">Não foi possível carregar sua conta.</main></StorePageLayout>
  if (!account.user) return <StorePageLayout><main className={styles.status}>
    <h1>Minha conta</h1>
    <p>Entre para ver seu perfil, endereço e pedidos.</p>
    <Link to={paths.login}>Fazer login</Link>
  </main></StorePageLayout>

  const address = account.address
  const profile = account.profile
  const profileData = { ...profile, name: profile?.name || account.user.defaultUserName, phone: profile?.phone || '' }
  const addressSummary = address
    ? `${address.street || ''}, ${address.number || ''} · ${address.city || ''} - ${address.cep || ''}`
    : 'Adicione um endereço para entrega'

  return <StorePageLayout>
    <main className={styles.page}>
      <h1>Minha conta</h1>
      {account.feedback && <p className={account.feedback.type === 'error' ? styles.error : styles.success} role={account.feedback.type === 'error' ? 'alert' : 'status'}>{account.feedback.message}</p>}
      <section className={styles.profileCard} aria-label="Perfil do cliente">
        <img src={account.user.defaultUserImage || 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'} alt="Foto de perfil" />
        <div className={styles.profileInfo}>
          <p className={styles.eyebrow}>Bem-vindo(a)</p>
          <h2>{account.user.defaultUserName || 'Cliente'}</h2>
        </div>
        <div className={styles.profileActions}>
          <Button variant="secondary" onClick={account.openProfileEditor}>Editar perfil</Button>
          <Button variant="secondary" onClick={account.signOut}>Sair</Button>
        </div>
      </section>

      {account.isAdmin && <Link className={styles.adminLink} to={paths.admin}>Abrir administração</Link>}

      <section className={styles.options} aria-label="Opções da conta">
        <button className={styles.optionCard} onClick={account.openAddressEditor}>
          <span className={styles.optionIcon} aria-hidden="true">⌖</span>
          <span><strong>Endereço</strong><small>{addressSummary}</small></span>
          <span aria-hidden="true">›</span>
        </button>
        <Link className={styles.optionCard} to={paths.favorites}>
          <span className={styles.optionIcon} aria-hidden="true">♡</span>
          <span><strong>Favoritos</strong><small>Sua lista de produtos favoritos</small></span>
          <span aria-hidden="true">›</span>
        </Link>
        <Link className={styles.optionCard} to={paths.orders}>
          <span className={styles.optionIcon} aria-hidden="true">▣</span>
          <span><strong>Meus pedidos</strong><small>Acompanhe suas compras</small></span>
          <span aria-hidden="true">›</span>
        </Link>
      </section>

      <AccountDialog title="Editar perfil" open={account.dialog === 'profile'} onClose={account.closeDialog}>
        {account.dialog === 'profile' && <ProfileForm initialData={profileData} saving={account.isSaving} onSubmit={account.saveProfile} />}
      </AccountDialog>
      <AccountDialog title="Endereço de entrega" open={account.dialog === 'address'} onClose={account.closeDialog}>
        {account.dialog === 'address' && <AddressForm initialData={address} saving={account.isSaving} onSubmit={account.saveAddress} />}
      </AccountDialog>
    </main>
  </StorePageLayout>
}
