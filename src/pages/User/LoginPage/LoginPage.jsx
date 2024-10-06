import { useState } from 'react'
import { Footer } from '../../../components/Footer/Footer'
import { LoginForm } from '../../../components/Forms/LoginForm/LoginForm'
import { Header } from '../../../components/Header/Header'
import { PageTitle } from '../../../components/PageTitle/PageTitle'
import style from './LoginPage.module.css'
import { SignInForm } from '../../../components/Forms/SignInForm/SignInForm'
import { ButtonText } from '../../../components/Buttons/Buttons'

export function LoginPage (){

    const [loginForm, setLoginForm] = useState(true)

    return (
        <>
            <Header/>
            <section>
                <div className={style.textContent}>
                    <PageTitle/>
                    { loginForm ? <h2>Login</h2> : <h2>Criar Conta</h2> }
                </div>
                <div className={style.formContent}>
                    { loginForm ? <LoginForm/> : <SignInForm/> }
                    { loginForm
                        ? <ButtonText label="Criar conta" onClick={()=>{setLoginForm(false)}} />
                        : <ButtonText label="Login" onClick={()=>{setLoginForm(true)}} />
                    }
                </div>
            </section>
            <Footer/>
        </>
    )
}