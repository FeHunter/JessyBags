import { useState } from 'react'
import { Footer } from '../../../components/Footer/Footer'
import { LoginForm } from '../../../components/Forms/LoginForm/LoginForm'
import { Header } from '../../../components/Header/Header'
import { PageTitle } from '../../../components/PageTitle/PageTitle'
import style from './LoginPage.module.css'
import { SignInForm } from '../../../components/Forms/SignInForm/SignInForm'
import { ButtonText } from '../../../components/Buttons/Buttons'
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'

export function LoginPage (){

    const [loginForm, setLoginForm] = useState(true)

    function scrollToTop () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.container}>
                    <div className={style.textContent}>
                        <PageTitle/>
                        { loginForm ? <h2>Fazer Login</h2> : <h2>Criar Conta</h2> }
                    </div>
                    <div className={style.formContent}>
                        { loginForm ? <LoginForm/> : <SignInForm/> }
                        { loginForm
                            ? <ButtonText label="Criar conta" onClick={()=>{setLoginForm(false); scrollToTop()}} />
                            : <ButtonText label="Login" onClick={()=>{setLoginForm(true); scrollToTop()}} />
                        }
                    </div>
                </section>
            }
            footer={<Footer/>}
        />
    )
}