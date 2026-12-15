import { Header } from '../../components/Header/Header'
import { Footer } from '../../components/Footer/Footer'
import { DefaultPageLayout } from '../../components/default_page_layout/DefaultPageLayout'

/** Compatibility shell while shared layout is migrated out of the legacy component tree. */
export function StorePageLayout({ children }) {
  return <DefaultPageLayout header={<Header />} container={children} footer={<Footer />} />
}
