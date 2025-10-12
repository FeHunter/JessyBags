import { useEffect, useState } from 'react'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import { supabase } from '../../../services/supabase/supabaseClient'
import style from './UserPage.module.css'

export function UserPage (){

    // User
    const [user, setUser] = useState(null)
    useEffect( ()=>{
        supabase.auth.onAuthStateChange(async (event, session)=>{
            if (session){
                const { user } = session
                if (user) setUser(user)
            }
        })
    },[])

    const default_img = 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.container}>
                    <h2>Minha Conta</h2>
                    <div className={style.userCard}>
                        <div className={style.userProfileImg}>
                            <img src={default_img} />
                        </div>
                        <div className={style.userInfo}>
                            <p>Bem-vindo, {user && user.user_metadata.displayName || ''}</p>
                        </div>
                    </div>
                </section>
            }
            footer={<Footer/>}
        />
    )
}