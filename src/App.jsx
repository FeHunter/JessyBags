import './App.css'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { history } from './history'
import { Avatar } from './components/Avatar/Avatar'
import { BannerCache } from './components/Banners/Cookies_Cache/BannerCache'
// Pages
import PagesRoutes from './assets/PagesRoutes'
import { AdmPage } from './pages/Adm/AdmPage'
import { RegisterProductPage } from './pages/Adm/RegisterProductPage'
import { HomePage } from './pages/User/HomePage/HomePage'
import { ProductPage } from './pages/User/ProductPage/ProductPage'
import { CartPage } from './pages/User/CartPage/CartPage'
import { ProductsList } from './pages/User/ProductsList/ProductsList'
import { AboutMe } from './pages/User/AboutMe/AboutMe'
import { LoginPage } from './pages/User/LoginPage/LoginPage'
import { FavoritesList } from './pages/User/FavoritesList/FavoritesList'
import { UserPage } from './pages/User/UserPage/UserPage'
import { OrdersPage } from './pages/User/OrdersPage/OrdersPage'
import { PaymentConfirmed } from './pages/User/PaymentConfirmed/PaymentConfirmed'
import { Shipping } from './pages/Adm/Shipping'
import { ScrollToTop } from './utils/IphoneBlankScreenFix'
import { useCachedResource } from './services/reactQuery/useCachedResource'
import { TermsOfUse } from './pages/User/TermsOfUse/TermsOfUse'
import { LookSugestProvider } from './contexts/LookSugestContext'
import { AfiliatesRegister } from './pages/SalesAfiliates/Register/AfiliatesRegister'

function AppRoutes() {
  const location = useLocation()

  // IOS Iphone - blank screen bug fix
  useEffect(() => {
    const handlePageShow = (event) => {
      if (event.persisted) {
        window.location.reload()
      }
    }
    window.addEventListener('pageshow', handlePageShow)
    return () => window.removeEventListener('pageshow', handlePageShow)
  }, [])

  return (
    <>
      <ScrollToTop />
      <Routes location={location} key={location.pathname}>
        <Route path={PagesRoutes.HomePage} element={<HomePage />} />
        <Route path={PagesRoutes.UserPage} element={<UserPage />} />
        <Route path={"/ProductPage/:id"} element={ <ProductPage /> } /> 
        <Route path={PagesRoutes.Cart} element={<CartPage />} />
        <Route path={PagesRoutes.PaymentConfirmed} element={<PaymentConfirmed />} />
        <Route path={PagesRoutes.Orders} element={<OrdersPage />} />
        <Route path={PagesRoutes.Favorites} element={<FavoritesList />} />
        <Route path={"/Lista-De-Produtos/:search"} element={<ProductsList />} />
        <Route path={PagesRoutes.AboutMe} element={<AboutMe />} />
        <Route path={PagesRoutes.TermsOfUse} element={<TermsOfUse />} />
        <Route path={PagesRoutes.LoginPage} element={<LoginPage />} />
        {/* ADM PAGES */}
        <Route path={PagesRoutes.AdmPage} element={<AdmPage />} />
        <Route path={PagesRoutes.RegisterProduct} element={<RegisterProductPage />} />
        <Route path={PagesRoutes.ShippingManager} element={<Shipping />} />
        {/* SALES AFILIATES */}
        {/* <Route path={PagesRoutes.SalesAfiliatesRegister} element={<AfiliatesRegister />} /> */}
      </Routes>
    </>
  )
}

function App() {

  const { data } = useCachedResource('home_config')
  useEffect(() => {
    if (data) {
      const colors = data.color_pallet
      document.documentElement.style.setProperty('--background-color', colors.bk_color)
      document.documentElement.style.setProperty('--header-color', colors.hd_color)
      document.documentElement.style.setProperty('--button-border', colors.main_color)
      document.documentElement.style.setProperty('--button-color', colors.main_color)
      document.documentElement.style.setProperty('--button-text-color', colors.btn_txt_color)
      document.documentElement.style.setProperty('--text-color', colors.main_color)
      document.documentElement.style.setProperty('--i-color', colors.main_color)
      document.documentElement.style.setProperty('--box-shadow-color', colors.shadow_color)
      document.documentElement.style.setProperty('--border-color', colors.borders_color)
    }
  }, [data])

  return (
    <BrowserRouter
      history={history}
      future={{ v7_startTransition: true }}
    >
      <LookSugestProvider> {/* Outfit Sugesttion */}
        <AppRoutes />
        <Avatar />
        {/* <BannerCache /> */}
      </LookSugestProvider>
    </BrowserRouter>
  )
}

export default App