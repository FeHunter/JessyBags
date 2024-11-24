/*
    Documentação login com Google: https://firebase.google.com/docs/auth/web/google-signin
*/

import style from './LoginForm.module.css'
import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { ButtonFormValidation } from '../../Buttons/Buttons'
import { useNavigate } from 'react-router-dom';


// Google Login
import { getAuth, signInWithPopup, getRedirectResult, GoogleAuthProvider } from "firebase/auth";
import { SaveOnLocalStorage } from '../../../assets/LocalStorage/ManagerLocalStorage';
import PagesRoutes from '../../../assets/PagesRoutes';

export function LoginForm (){

    const navigate = useNavigate()

    const [isValid, setIsValid] = useState(false)

    // login with Google
    const provider = new GoogleAuthProvider();
    function LoginGoogle(){
        const auth = getAuth();
        signInWithPopup(auth, provider)
        .then((result) => {
          const credential = GoogleAuthProvider.credentialFromResult(result);
          const user = result.user;
          navigate(PagesRoutes.Cart)
        }).catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
        })
    }

    return (
        <Formik
            initialValues={{ email: '', password: ''}}
        >
            <Form className={style.formContent}>
                <div style={{width: '100%'}} onClick={()=>{setIsValid(false)}}>
                    <div className={style.itemForm}>
                        <label htmlFor="email">E-mail*</label>
                        <Field id="email" type="text" name="email" placeholder="..." className={style.fieldInput} />
                        <ErrorMessage name="email" component="p" className={style.errorMessage}/>
                    </div>
                    <div className={style.itemForm}>
                        <label htmlFor="password">Senha *</label>
                        <Field id="password" type="text" name="password" placeholder="..." className={style.fieldInput} />
                        <ErrorMessage name="password" component="p" className={style.errorMessage}/>
                    </div>
                    <div className={style.LoginOptions}>
                        <span className={style.autLoginContent} onClick={()=>{LoginGoogle()}}>
                            <i class="fa-brands fa-google"></i>
                        </span>
                        <ButtonFormValidation isValid={isValid} label="Login" />
                    </div>
                </div>
            </Form>
        </Formik>
    )
}