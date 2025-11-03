import { useEffect, useState } from 'react'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { supabase } from '../../../services/supabase/supabaseClient'
import style from './UserPage.module.css'
import { UserPageOptionCard } from '../../../components/UserPage/UserPageOptionCard/UserPageOptionCard'
import { useNavigate } from 'react-router-dom'
import PagesRoutes from '../../../assets/PagesRoutes'
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions'
import { ButtonToConfirm } from '../../../components/Buttons/Buttons'
import { PopUpWindow } from '../../../components/Windows/PopUp/PopUpWindow'

export function UserPage (){

    const navigate = useNavigate()

    // User
    const [user, setUser] = useState(null)
    useEffect( ()=>{
        supabase.auth.onAuthStateChange(async (event, session)=>{
            if (session){
                const { user } = session
                if (user) {
                    setUser(user)
                    localStorage.setItem('local_user', JSON.stringify(user))
                }
            }
        })
    },[])

    // verify if user is admin
    const [isAdmin, setIsAdmin] = useState(false)
    useEffect(()=>{
        if (user) verifyAdmin ()
    }, [user])
    const verifyAdmin = async () => {
        const result = await SelectOnTableWhere('storeTest_admin', 'email', 'email', user.email)
        if (result.email == user.email) setIsAdmin(true)
    }

    // Toggle for address form
    const [addressForm, setAddressForm] = useState(false)

    //SignOut LogOut
    const signOut = async () => {
        localStorage.removeItem('local_user')
        const {error} = await supabase.auth.signOut()
        if (error) console.log("erro ao sair")
        else navigate(PagesRoutes.HomePage)
    }

    const default_img = 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.container}>
                    <PopUpWindow toggle={addressForm}>
                        <div>
                            Form para Endereço
                        </div>
                    </PopUpWindow>
                    <h2>Minha Conta</h2>
                    <article className={style.userCard}>
                        <div className={style.userProfileImg}>
                            <img src={default_img} />
                        </div>
                        <div className={style.userInfo}>
                            <p className={style.userName}>Bem-vindo, {user && user.user_metadata.displayName}</p>
                        </div>
                        <button className={style.userSignOut} title='Sair da conta'
                            onClick={()=>{ signOut() }}
                        >
                            <i class="fa-solid fa-right-from-bracket"></i>
                        </button>
                    </article>
                    {isAdmin && <ButtonToConfirm icon={'Admin - Gerenciar produtos'} onClick={()=>{ navigate(PagesRoutes.AdmPage) }} />
                    }
                    <article className={style.optionsList}>
                        {/* <UserPageOptionCard
                            onClick={()=> { }}
                            icon={ <i class="fa-solid fa-location-dot"></i> }
                            title={'Endereço'}
                            subTitle={'Rua xxx, N° 12, Cidade Y - CEP'}
                        /> */}
                        <UserPageOptionCard
                            onClick={()=> { navigate(PagesRoutes.Favorites) }}
                            icon={ <i class="fa-regular fa-heart"></i> }
                            title={'Favoritos'}
                            subTitle={'Sua lista de produtos favoritados'}
                        />
                        <UserPageOptionCard
                            onClick={()=> { navigate(PagesRoutes.Orders) }}
                            icon={ <i class="fa-solid fa-bag-shopping"></i> }
                            title={'Meus Pedidos'}
                            subTitle={'Veja históricos e acompanhe suas compras'}
                        />
                        {/* <UserPageOptionCard
                            onClick={()=> { }}
                            icon={ <i class="fa-regular fa-thumbs-up"></i> }
                            title={'Avaliações'}
                            subTitle={'Avalie suas compras e veja suas avaliações'}
                        /> */}
                    </article>
                </section>
            }
            footer={<Footer/>}
        />
    )
}