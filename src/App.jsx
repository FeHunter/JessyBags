import { unstable_HistoryRouter as HistoryRouter, Route, Routes } from 'react-router-dom'
import { history } from './history'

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


function App() {

  return (
    <HistoryRouter history={history}>
      <Routes> 
        <Route path={PagesRoutes.HomePage} element={<HomePage />} />
        <Route path={PagesRoutes.UserPage} element={<UserPage/>} />
        <Route path={"/ProductPage/:id"} element={<ProductPage/>} />
        <Route path={PagesRoutes.Cart} element={<CartPage/>} />
        <Route path={PagesRoutes.Favorites} element={<FavoritesList/>} />
        <Route path={PagesRoutes.ProductsList} element={<ProductsList/>} />
        <Route path={PagesRoutes.AboutMe} element={<AboutMe/>} />
        <Route path={PagesRoutes.Contacts} element={<ContactsPage/>} />
        <Route path={PagesRoutes.LoginPage} element={<LoginPage/>} />
        {/* ADM PAGES */}
        <Route path={PagesRoutes.AdmPage} element={<AdmPage/>} />
        <Route path={PagesRoutes.RegisterProduct} element={<RegisterProductPage/>} />
      </Routes>
    </HistoryRouter>
  )
}

export default App;
