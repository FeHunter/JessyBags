import { BrowserRouter , Route, Routes } from 'react-router-dom'
import { history } from './history'

import { useEffect, useState } from 'react'
import { SelectOnTableWhere } from './services/supabase/supabaseActions'

import './App.css'
import PagesRoutes from './assets/PagesRoutes'
import { AdmPage } from './pages/Adm/AdmPage'
import { RegisterProductPage } from './pages/Adm/RegisterProductPage'
import { HomePage } from './pages/User/HomePage/HomePage'
import { ProductPage } from './pages/User/ProductPage/ProductPage'
import { CartPage } from './pages/User/CartPage/CartPage'
import { ProductsList } from './pages/User/ProductsList/ProductsList'
import { AboutMe } from './pages/User/AboutMe/AboutMe'
import { ContactsPage } from './pages/User/ContactsPage/ContactsPage'
import { LoginPage } from './pages/User/LoginPage/LoginPage'
import { FavoritesList } from './pages/User/FavoritesList/FavoritesList'
import { UserPage } from './pages/User/UserPage/UserPage'
import { OrdersPage } from './pages/User/OrdersPage/OrdersPage'
import { PaymentConfirmed } from './pages/User/PaymentConfirmed/PaymentConfirmed'
import { Shipping } from './pages/Adm/Shipping'
import { ScrollToTop } from './utils/IphoneBlankScreenFix'

function App() {

  // const [colors, setColors] = useState(null)
  // useEffect(()=>{ LoadSiteColors() }, [])
  // const LoadSiteColors = async () => {
  //   const data = await SelectOnTableWhere('storeTest_site_options', 'color_pallet', 'config_id', 1, true)
  //   if (data){
  //     const colors = JSON.parse(data.color_pallet)
  //     setColors(colors)
  //   }
  // }
  // useEffect(()=>{
  //   if (colors != null) ApplyColors()
  // },[colors])
  // const ApplyColors = () => {
  //   document.documentElement.style.setProperty('--background-color', colors.bk_color)
  //   document.documentElement.style.setProperty('--header-color', colors.hd_color)
  //   document.documentElement.style.setProperty('--button-border', colors.main_color)
  //   document.documentElement.style.setProperty('--button-color', colors.main_color)
  //   document.documentElement.style.setProperty('--button-text-color', colors.btn_txt_color)
  //   document.documentElement.style.setProperty('--text-color', colors.main_color)
  //   document.documentElement.style.setProperty('--i-color', colors.main_color)
  //   document.documentElement.style.setProperty('--box-shadow-color', colors.shadow_color)
  //   document.documentElement.style.setProperty('--border-color', colors.borders_color)
  // }


  // --background-color       | bk_color
  // --header-color           | hd_color
  // --button-border          | main_color
  // --button-color           | main_color
  // --button-text-color      | btn_txt_color
  // --text-color             | main_color
  // --i-color                | main_color
  // --box-shadow-color       | shadow_color
  // --border-color           | borders_color

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path={PagesRoutes.HomePage} element={<HomePage />} />
        <Route path={PagesRoutes.UserPage} element={<UserPage/>} />
        <Route path={"/ProductPage/:id"} element={<ProductPage/>} />
        <Route path={PagesRoutes.Cart} element={<CartPage/>} />
        <Route path={PagesRoutes.PaymentConfirmed} element={<PaymentConfirmed/> } />
        <Route path={PagesRoutes.Orders} element={<OrdersPage/>} />
        <Route path={PagesRoutes.Favorites} element={<FavoritesList/>} />
        {/* <Route path={PagesRoutes.ProductsList} element={<ProductsList/>} /> */}
        <Route path={"/Lista De Produtos/:search"} element={<ProductsList/>} />
        <Route path={PagesRoutes.AboutMe} element={<AboutMe/>} />
        <Route path={PagesRoutes.Contacts} element={<ContactsPage/>} />
        <Route path={PagesRoutes.LoginPage} element={<LoginPage/>} />
        {/* ADM PAGES */}
        <Route path={PagesRoutes.AdmPage} element={<AdmPage/>} />
        <Route path={PagesRoutes.RegisterProduct} element={<RegisterProductPage/>} />
        <Route path={PagesRoutes.ShippingManager} element={<Shipping/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
