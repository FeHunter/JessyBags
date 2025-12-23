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
import { Formik, Form } from 'formik'
import { FormInputField } from '../../../components/Forms/FormInputField'
import { FormSection } from '../../../components/Forms/FormSection'
import { ItemForm } from '../../../components/Forms/ItemForm'
import * as yup from 'yup'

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
    const [windowsToggle, setWindowsToggle] = useState({
        profile: false
    })

    //SignOut LogOut
    const signOut = async () => {
        localStorage.removeItem('local_user')
        const {error} = await supabase.auth.signOut()
        if (error) console.log("erro ao sair")
        else navigate(PagesRoutes.HomePage)
    }

    
    
    const brazilPhoneRegex = /^(?:\+?55\s*)?(?:\(?\d{2}\)?\s*)?(?:9\d{4}[-\s]?\d{4}|\d{4}[-\s]?\d{4})$/;
    const validaiton = yup.object().shape({
        user_phone: yup.string()
          .required('Telefone é obrigatório')
          .test('format-br', 'Telefone inválido (use um número BR com DDD)', (value) =>
            value ? brazilPhoneRegex.test(value) : false
          )
        
    })

    const default_img = 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.container}>
                    <h2>Minha Conta</h2>
                    <article className={style.userCard}>
                        <div className={style.userProfileImg}>
                            <img src={default_img} />
                        </div>
                        <div className={style.userInfo}>
                            <p className={style.userName}>Bem-vindo, {user && user.user_metadata.displayName}</p>
                            <button className={style.buttun} onClick={()=>{ setWindowsToggle({...windowsToggle, profile: true}) }} >Editar <i class="fa-regular fa-pen-to-square"></i> </button>
                        </div>
                        <button className={style.buttun} title='Sair da conta' onClick={()=>{ signOut() }} >
                            Sair
                            <i class="fa-solid fa-right-from-bracket"></i>
                        </button>

                        <PopUpWindow toggle={windowsToggle.profile} onClose={()=>{ setWindowsToggle({...windowsToggle, profile: false}) }} >
                            <div className={style.userInfoWindow}>
                                <Formik
                                    initialValues={{user_name: '', user_phone: ''}}
                                    validationSchema={validaiton}
                                >
                                    <Form className={style.userForm}>
                                        <ItemForm>
                                            <label htmlFor="user_name">Nome</label>
                                            <FormInputField id="user_name" type="text" name="user_name" placeholder="Nome de usuário" />
                                        </ItemForm>
                                        <ItemForm>
                                            <label htmlFor="user_photo">Foto de perfil</label>
                                            <input type="file" />
                                            <div className={style.userFormImages}>
                                                <p>Foto Atual:</p>
                                                <img src={default_img} className={style.userFormProfile} alt={`user_name_image`} srcset="user_name_image" />
                                                <p>Nova Foto:</p>
                                                <img src={default_img} className={style.userFormProfile} alt={`user_name_image`} srcset="user_name_image" />
                                            </div>
                                        </ItemForm>
                                        <ItemForm>
                                            <label htmlFor="user_phone">Telefone</label>
                                            <FormInputField id="user_phone" type="phone" name="user_phone" placeholder="(11) 9 0000-0000" />
                                        </ItemForm>
                                    </Form>
                                </Formik>
                                <ButtonToConfirm icon={'Salvar'} onClick={()=>{}} />
                            </div>
                        </PopUpWindow>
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