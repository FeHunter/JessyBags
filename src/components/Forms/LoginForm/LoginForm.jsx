import style from './LoginForm.module.css'
import { useState } from 'react'
import { Formik, Form, ErrorMessage } from 'formik'
import { FormInputField } from '../FormInputField'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import * as yup from 'yup'
import PagesRoutes from '../../../assets/PagesRoutes';
import { toast, ToastContainer } from 'react-toastify';
import { supabase } from '../../../services/supabase/supabaseClient';

export function LoginForm (){

    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const [loading, setloading] = useState(false)

    const SignInWithGoogle = async () => {
        const {data, error} = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: 'https://lalunejessybags.firebaseapp.com/Minha-Conta' }
        })
        if (data){
            // GoToUserPage()
        }
        if (error) {
            toast('Erro ao fazer login com o Google, tente novamente.')
        }
    }
    
    // login with email and password
    const SignInEmailPassword = async (values) => {
        try {
            const { error } = await supabase.auth.signInWithPassword({email: values.email, password: values.password})
            if (error){
                toast("Erro ao realizar cadastro, tente novamente.")
                console.log(error)
            }else {
                GoToUserPage()
                setloading(false)
            }
        }catch (err){
            console.log(`Erro no login: ${err.message}`)
        }
    }

    const GoToUserPage = () => {
        queryClient.invalidateQueries(['user'])
        navigate(PagesRoutes.UserPage)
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
                        <FormInputField  id="email" type="text" name="email" placeholder="..." />
                        <ErrorMessage name="email" component="p" className={style.errorMessage}/>
                    </div>
                    <div className={style.itemForm}>
                        <label htmlFor="password">Senha *</label>
                        <FormInputField  id="password" type="password" name="password" placeholder="..." className={style.fieldInput} />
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