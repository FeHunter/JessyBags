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
import { UserProfileForm } from '../../../components/Forms/userForms/userProfileForm'
import { UserAddressForm } from '../../../components/Forms/userForms/userAddressForm'
import { ToastContainer, toast } from 'react-toastify'
import { GetUser } from '../../../services/supabase/supabaseSiteAction'
import { AdminCallEdgeFunctionActions } from '../../../services/supabase/supabaseEdgeFunctionsCall'
import { QueryClient } from '@tanstack/react-query'

export function UserPage (){

    // VARIABLES
    const navigate = useNavigate()
    // User
    const user = GetUser()
    // USER PROFILE
    const [profileData, setProfileData] = useState(null)
    const [userAddress, setUserAddress] = useState(null)
    // verify if user is admin
    const [isAdmin, setIsAdmin] = useState(false)
    // Toggle for address form
    const [windowsToggle, setWindowsToggle] = useState({
        profile: false,
        address: false,
    })
    const default_img = 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'
    const USER_NAME = (profileData && profileData.name) || (user && user.user_metadata.displayName)
    const USER_PROFILE_IMG = profileData && profileData.image_url || default_img


    // USE EFFECT
    useEffect(()=>{
        if (user && !profileData && !userAddress) LoadData()
    },[user])
    useEffect(()=>{
        if (user) verifyAdmin ()
    }, [user])


    // FUNCTIONS
    const LoadData = async () => {
        const data = await SelectOnTableWhere('storeTest_user', '*', 'user_uid', user.id)
        if (data){
            setProfileData(data.profile)
            setUserAddress(data.address)
        }else{
            // setProfileData({ name: user.user_metadata.displayName })
            signOut()
        }
    }
    const verifyAdmin = async () => {
        const res = await AdminCallEdgeFunctionActions('verifypermission', user.email, {email: user.email})
        setIsAdmin(res.data)
    }
    //SignOut LogOut
    const signOut = async () => {
        try {
            const { error } = await supabase.auth.signOut()
            if (error) {
                console.log('Erro ao sair:', error.message)
            }
            QueryClient.invalidateQueries(['user']) // Check this late
        } catch (err) {
            console.log('Falha inesperada no signOut:', err?.message)
        } finally {
            localStorage.removeItem('local_user')
            navigate(PagesRoutes.HomePage)
        }
    }
    // Save user address
    const SaveOnDB = async (values) => {
        try {
            toast('Salvando endereço...')
            const { data: { session } } = await supabase.auth.getSession()
            if (!session) {
                toast('Usuário não autenticado')
                return
            }

            const SUPABASE_URL = 'https://jrxdgxvgbwkzclwryzmn.supabase.co'
            const resp = await fetch(`${SUPABASE_URL}/functions/v1/userAddressForm`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${session.access_token}`, },
                body: JSON.stringify(values)
            })

            if (!resp.ok){
                console.log(resp.json().then((res)=>{console.log(res)}))
                toast("Algo deu errado, tente novamente.")
            }

        }catch (err) {
            console.log('Erro ao salvar endereço:', err?.message)
            toast('Erro ao salvar endereço.')
        }finally {
            setUserAddress(values)
            setWindowsToggle({...windowsToggle, address: false })
            // window.location.reload()
        }
    }

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.container}>
                    <ToastContainer />
                    <h2>Minha Conta</h2>
                    <article className={style.userCard}>
                        <div className={style.userProfileImg}>
                            <img src={USER_PROFILE_IMG} alt={`${USER_NAME}_profile_image`} />
                        </div>
                        <div className={style.userInfo}>
                            <p className={style.userName}>Bem-vindo, {USER_NAME}.</p>
                            <button className={style.buttun} onClick={()=>{ setWindowsToggle({...windowsToggle, profile: true}) }} >Editar <i class="fa-regular fa-pen-to-square"></i> </button>
                        </div>
                        <button className={style.buttun} title='Sair da conta' onClick={()=>{ signOut() }} >
                            Sair
                            <i class="fa-solid fa-right-from-bracket"></i>
                        </button>
                    </article>
                    {isAdmin && <ButtonToConfirm icon={'Admin - Gerenciar produtos'} onClick={()=>{ navigate(PagesRoutes.AdmPage) }} />
                    }
                    <article className={style.optionsList}>
                        <UserPageOptionCard
                            onClick={()=> { setWindowsToggle({...windowsToggle, address: true}) }}
                            icon={ <i class="fa-solid fa-location-dot"></i> }
                            title={'Endereço'}
                            subTitle={`${userAddress?.street || '...'}, N° ${userAddress?.number || '...'}, ${userAddress?.city || '...'} - ${userAddress?.cep || '...'}`} 
                        />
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

                    {/* Pop-UP Windows */}
                    <PopUpWindow
                        title={'Editar Perfil'}
                        toggle={windowsToggle.profile} customStyle={style.formPopWindow}
                        onClose={()=>{ setWindowsToggle({...windowsToggle, profile: false}) }}
                    >
                        <UserProfileForm initialData={profileData} />
                    </PopUpWindow>
                    <PopUpWindow
                        title={'Editar Endereço'}
                        toggle={windowsToggle.address} customStyle={style.formPopWindow}
                        onClose={()=>{ setWindowsToggle({...windowsToggle, address: false}) }}
                    >
                        <UserAddressForm initialData={userAddress} readValues={(values) => { SaveOnDB(values) }} />
                    </PopUpWindow>
                </section>
            }
            footer={<Footer/>}
        />
    )
}