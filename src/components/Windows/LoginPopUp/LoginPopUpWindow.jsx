import { useState } from 'react'
import style from './LoginPopUpWindow.module.css'
import { PageTitle } from '../../../components/PageTitle/PageTitle'
import { LoginForm } from '../../../components/Forms/LoginForm/LoginForm'
import { SignInForm } from '../../../components/Forms/SignInForm/SignInForm'
import { ButtonText } from '../../../components/Buttons/Buttons'

export function LoginPopUpWindow () {
    
    const [loginForm, setLoginForm] = useState(true)

    return (
        <section className={style.container}>
            <div className={style.textContent}>
                <PageTitle/>
                { loginForm ? <h2>Fazer Login</h2> : <h2>Criar Conta</h2> }
            </div>
            <div className={style.formContent}>
                { loginForm ? <LoginForm/> : <SignInForm/> }
                <div className={style.buttons}>
                    { loginForm
                        ? <ButtonText label="Criar conta" onClick={()=>{setLoginForm(false) }} />
                        : <ButtonText label="Login" onClick={()=>{setLoginForm(true) }} />
                    }
                </div>
            </div>
        </section>
    )
}