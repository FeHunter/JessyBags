import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { paths } from './paths'
import { ScrollToTop } from '../../utils/IphoneBlankScreenFix'
import { Avatar } from '../../components/Avatar/Avatar'
import { BannerCache } from '../../components/Banners/Cookies_Cache/BannerCache'
import { LoginView } from '../../features/customers/auth'
import { ProductListingView } from '../../features/customers/catalog'
import { ProductView } from '../../features/customers/product'
import { FavoritesView } from '../../features/customers/favorites'
import { HomeView } from '../../features/customers/home'
import { AboutView } from '../../features/customers/about'
import { TermsView } from '../../features/customers/terms-of-use'
import { AccountView } from '../../features/customers/account'
import { CartView } from '../../features/customers/cart'
import { OrdersView } from '../../features/customers/orders'
import { PaymentConfirmationView } from '../../features/customers/checkout/confirmation'
import { ShippingManagementView } from '../../features/admin/shipping-management'
import { CreateProductView } from '../../features/admin/catalog'
import { RequireAuth } from './RequireAuth'
import { AdminDashboardView } from '../../features/admin/dashboard'
import { RequireAdmin } from './RequireAdmin'

function RouteContent() {
  const location = useLocation()

  useEffect(() => {
    const handlePageShow = (event) => {
      if (event.persisted) window.location.reload()
    }
    window.addEventListener('pageshow', handlePageShow)
    return () => window.removeEventListener('pageshow', handlePageShow)
  }, [])

  return (
    <>
      <ScrollToTop />
      <Routes location={location} key={location.pathname}>
        <Route path={paths.home} element={<HomeView />} />
        <Route path={paths.account} element={<RequireAuth><AccountView /></RequireAuth>} />
        <Route path={paths.product} element={<ProductView />} />
        <Route path={paths.cart} element={<RequireAuth><CartView /></RequireAuth>} />
        <Route path={paths.paymentConfirmed} element={<RequireAuth><PaymentConfirmationView /></RequireAuth>} />
        <Route path={paths.orders} element={<RequireAuth><OrdersView /></RequireAuth>} />
        <Route path={paths.favorites} element={<RequireAuth><FavoritesView /></RequireAuth>} />
        <Route path={paths.products} element={<ProductListingView />} />
        <Route path={paths.about} element={<AboutView />} />
        <Route path={paths.terms} element={<TermsView />} />
        <Route path={paths.login} element={<LoginView />} />
        <Route path={paths.admin} element={<RequireAdmin><AdminDashboardView /></RequireAdmin>} />
        <Route path={paths.registerProduct} element={<RequireAdmin><CreateProductView /></RequireAdmin>} />
        <Route path={paths.shippingManager} element={<RequireAdmin><ShippingManagementView /></RequireAdmin>} />
      </Routes>
      <Avatar />
      <BannerCache />
    </>
  )
}

export function AppRouter() {
  return <BrowserRouter future={{ v7_startTransition: true }}><RouteContent /></BrowserRouter>
}
