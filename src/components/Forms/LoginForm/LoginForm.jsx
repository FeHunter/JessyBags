import style from './LoginForm.module.css'
import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { ButtonFormValidation, ButtonToConfirm } from '../../Buttons/Buttons'
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup'

// Google Login
import PagesRoutes from '../../../assets/PagesRoutes';
import { toast, ToastContainer } from 'react-toastify';
import { supabase } from '../../../services/supabase/supabaseClient';

export function LoginForm (){

    const navigate = useNavigate()
    const [loading, setloading] = useState(false)

    const SignInWithGoogle = async () => {
        const {data, error} = await supabase.auth.signInWithOAuth({
            provider: 'google',
            // options: { redirectTo: '/' }
        })
        if (error) {
            toast('Erro ao fazer login com o Google, tente novamente.')
        }
    }
    
    // login with email and password
    const SignInEmailPassword = async (values) => {
        console.log('dentro do login')
        const { error } = supabase.auth.signInWithPassword({email: values.email, password: values.password})
        if (error){
            toast("Erro ao realizar cadastro, tente novamente.")
            console.log(error)
        }else {
            navigate(PagesRoutes.Favorites)
            setloading(false)
        }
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
                    SignInEmailPassword(values)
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
                                SignInWithGoogle()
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