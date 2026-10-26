import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import { TermCard } from './components/TermCard'
import { useTermsViewModel } from '../viewmodels/useTermsViewModel'
import styles from './TermsViews.module.css'

export function TermsView() {
  const termsView = useTermsViewModel()
  return <StorePageLayout><main className={styles.contentPage}>
    <header className={styles.title}><h1>Termos de uso</h1>{termsView.siteName && <p>{termsView.siteName}</p>}</header>
    {termsView.isLoading && <p role="status">Carregando termos…</p>}
    {termsView.error && <p role="alert">Não foi possível carregar os termos.</p>}
    {!termsView.isLoading && !termsView.error && termsView.terms.length === 0 && <p>Os termos ainda não estão disponíveis.</p>}
    <div>{termsView.terms.map((term, index) => <TermCard key={term.id ?? index} term={term} count={index + 1} />)}</div>
  </main></StorePageLayout>
}
