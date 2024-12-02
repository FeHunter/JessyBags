/*
    Documentação login com Google: https://firebase.google.com/docs/auth/web/google-signin
*/

import style from './LoginForm.module.css'
import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { ButtonFormValidation, ButtonToConfirm } from '../../Buttons/Buttons'
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup'

// Google Login
import { getAuth, signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword } from "firebase/auth";
import PagesRoutes from '../../../assets/PagesRoutes';
import { toast, ToastContainer } from 'react-toastify';

export function LoginForm (){

    const navigate = useNavigate()

    const [loading, setloading] = useState(false)

    // login with Google
    const provider = new GoogleAuthProvider();
    const auth = getAuth();
    function LoginGoogle(){
        setloading(true) // prevent user to click login again
        signInWithPopup(auth, provider)
        .then((result) => {
          const credential = GoogleAuthProvider.credentialFromResult(result);
          const user = result.user;
          navigate(PagesRoutes.Cart)
        }).catch((error) => {
          console.log(`Error code: ${error.code} | Error Messaage: ${error.message}`)
          toast("Erro ao realizar login, tente novamente.")
        }).finally (()=>{
            setloading(false)
        })
    }

    // login with email and password
    function LoginEmailPassword (email, password) {
        setloading(true) // prevent user to click login again
        signInWithEmailAndPassword(auth, email, password)
        .then((credential) =>{
            navigate(PagesRoutes.Cart)
        }).catch((error) => {
            console.log(`Error code: ${error.code} | Error Messaage: ${error.message}`)
            showLoginErorMessage(error.message)
        }).finally (()=>{
            setloading(false)
        })
    }

    function showLoginErorMessage (msg){
        if (msg == "Firebase: Error (auth/invalid-credential)."){
            toast("usuário não encontrado.")
        }else {
            toast("Erro ao realizar login, tente novamente.")
        }
    }

    // form e-mail and password validation
    const validationSchema = yup.object({
        email: yup.string()
          .email('E-mail inválido')
          .required('E-mail é obrigatório'),
      
        password: yup.string()
          .min(8, 'A senha deve ter no mínimo 8 caracteres')
          .matches(/[A-Z]/, 'A senha deve conter pelo menos uma letra maiúscula')
          .matches(/[a-z]/, 'A senha deve conter pelo menos uma letra minúscula')
          .matches(/\d/, 'A senha deve conter pelo menos um número')
          .matches(/[@$!%*?&]/, 'A senha deve conter pelo menos um caractere especial (@, $, !, %, *, ?, &)')
          .required('Senha é obrigatória'),
      })

    return (
        <Formik
            initialValues={{ email: '', password: ''}}
            validationSchema={validationSchema}
            onSubmit={(values)=>{
                if (!loading){
                    LoginEmailPassword(values.email, values.password)
                }
            }}
        >
            <Form className={style.formContent}>
                <ToastContainer/>
                <div style={{width: '100%'}} onClick={()=>{setloading(false)}}>
                    <div className={style.itemForm}>
                        <label htmlFor="email">E-mail*</label>
                        <Field id="email" type="text" name="email" placeholder="..." className={style.fieldInput} />
                        <ErrorMessage name="email" component="p" className={style.errorMessage}/>
                    </div>
                    <div className={style.itemForm}>
                        <label htmlFor="password">Senha *</label>
                        <Field id="password" type="password" name="password" placeholder="..." className={style.fieldInput} />
                        <ErrorMessage name="password" component="p" className={style.errorMessage}/>
                    </div>
                    <div className={style.LoginOptions}>
                        <span className={style.autLoginContent} onClick={()=>{
                            if (!loading){
                                LoginGoogle()
                            }
                        }}>
                            <i class="fa-brands fa-google"></i>
                        </span>
                        <ButtonToConfirm type="submit" icon="Login" />
                    </div>
                </div>
            </Form>
        </Formik>
    )
}