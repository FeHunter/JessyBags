import { Link } from 'react-router-dom'
import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import { paths } from '../../../../app/router/paths'
import { useAdminDashboardViewModel } from '../viewmodels/useAdminDashboardViewModel'
import { SiteOptionForm } from '../../../../components/Forms/SiteOptionForm/SiteOptionForm'
import { HomePageForm } from '../../../../components/Forms/HomePageForm/HomePageForm'
import { AdminCatalogView } from '../../catalog/views/AdminCatalogView'
import { CreateProductView } from '../../catalog'
import { SocialMediaForm } from '../../../../components/Forms/SocialMediaForm/SocialMediaForm'
import { AboutMeForm } from '../../../../components/Forms/AboutMeForm/AboutMeForm'
import { AdditionalButtons } from '../../../../components/Forms/AdditionalButtons/AdditionalButtons'
import { SalesForm } from '../../../../components/Forms/SalesForm/SalesForm'
import { ShippingManagementView } from '../../shipping-management'
import { TermsForm } from '../../../../components/Forms/TermsForm/TermsForm'
import styles from './AdminDashboardView.module.css'

function AdminSection({ activeSection, user }) {
  switch (activeSection) {
    case 'site': return <SiteOptionForm user={user} />
    case 'home': return <HomePageForm user={user} />
    case 'create-product': return <CreateProductView embedded />
    case 'products': return <AdminCatalogView />
    case 'contact': return <SocialMediaForm user={user} />
    case 'about': return <AboutMeForm />
    case 'buttons': return <AdditionalButtons user={user} />
    case 'promotions': return <SalesForm />
    case 'shipping': return <ShippingManagementView embedded />
    case 'terms': return <TermsForm />
    default: return null
  }
}

export function AdminDashboardView() {
  const dashboard = useAdminDashboardViewModel()

  return <StorePageLayout>
    <main className={`${styles.dashboard} ${dashboard.navigationExpanded ? '' : styles.collapsed}`}>
      <header className={styles.pageHeader}>
        <div><p className={styles.eyebrow}>Área administrativa</p><h1>Gerenciar loja</h1></div>
        <Link to={paths.registerProduct} className={styles.quickAction}>Novo produto</Link>
      </header>
      <div className={styles.workspace}>
        <nav className={styles.navigation} aria-label="Seções administrativas">
          <button type="button" className={styles.collapseButton} onClick={dashboard.toggleNavigation} aria-expanded={dashboard.navigationExpanded}>
            {dashboard.navigationExpanded ? 'Recolher menu' : 'Expandir menu'}
          </button>
          {dashboard.sections.map(section => <button
            type="button"
            key={section.id}
            className={`${styles.navItem} ${dashboard.activeSection === section.id ? styles.active : ''}`}
            aria-current={dashboard.activeSection === section.id ? 'page' : undefined}
            onClick={() => dashboard.selectSection(section.id)}
          >
            <i className={section.icon} aria-hidden="true" />
            {dashboard.navigationExpanded && <span>{section.label}</span>}
          </button>)}
        </nav>
        <section className={styles.content} aria-label={dashboard.sections.find(section => section.id === dashboard.activeSection)?.label}>
          <AdminSection activeSection={dashboard.activeSection} user={dashboard.user} />
        </section>
      </div>
    </main>
  </StorePageLayout>
}
