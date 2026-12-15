import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import { AboutContent } from './components/AboutContent'
import { useAboutViewModel } from '../viewmodels/useAboutViewModel'
import styles from './ContentViews.module.css'

export function AboutView() {
  const about = useAboutViewModel()
  return <StorePageLayout><main className={styles.contentPage}>
    <h1 className={styles.srOnly}>Sobre a loja</h1>
    {about.isLoading && <p role="status">Carregando conteúdo…</p>}
    {about.error && <p role="alert">Não foi possível carregar esta página.</p>}
    {about.posts.map((post, index) => <AboutContent key={post.id ?? index} content={post} reverse={index % 2 !== 0} />)}
  </main></StorePageLayout>
}
