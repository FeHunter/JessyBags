import style from './SignInForm.module.css'
import { Formik, Form, ErrorMessage } from 'formik'
import { FormInputField } from '../FormInputField'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import { useState } from 'react'
import * as yup from 'yup'
import { toast, ToastContainer } from 'react-toastify'
import PagesRoutes from '../../../assets/PagesRoutes'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../../services/supabase/supabaseClient'
import { useQueryClient } from '@tanstack/react-query'

export function SignInForm (){

    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const [loading, setloading] = useState(false)

    // create account with e-mail and password
    const SignInEmailPassword = async (values) => {
        const { error } = supabase.auth.signUp({'email': values.email, 'password': values.password,
            options: { data: {
                    displayName: values.name
            } }
         })
        if (error){
            toast("Erro ao realizar cadastro, tente novamente.")
            console.log(error)
        }else {
            GoToUserPage()
            setloading(false)
        }
    }

    const GoToUserPage = () => {
        queryClient.invalidateQueries(['user'])
        navigate(PagesRoutes.UserPage)
    }

    // validation
    const registrationSchema = yup.object({
        name: yup.string()
            .required('Nome é obrigatório'),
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
        confirmPassword: yup.string()
            .oneOf([yup.ref('password'), null], 'As senhas não correspondem')
            .required('Confirmação de senha é obrigatória'),
      })

    return (
        <Formik
            initialValues={{ name: '', email: '', password: '', confirmPassword: '' }}
            validationSchema={registrationSchema}
            onSubmit={(values) => {
                if (!loading){
                    SignInEmailPassword(values)
                    setloading(true)
                }
            }}
        >
            <Form className={style.formContent}>
                <ToastContainer/>
                <div style={{width: '100%', marginBottom: '20px'}} onClick={()=>{setloading(false)}}>
                    <div className={style.itemForm}>
                        <label htmlFor="name">Nome*</label>
                        <FormInputField id="name" type="text" name="name" placeholder="Seu nome" />
                        <ErrorMessage name="name" component="p" className={style.errorMessage}/>
                    </div>
                    <div className={style.itemForm}>
                        <label htmlFor="email">E-mail*</label>
                        <FormInputField id="email" type="text" name="email" placeholder="..." />
                        <ErrorMessage name="email" component="p" className={style.errorMessage}/>
                    </div>
                    <div className={style.itemForm}>
                        <label htmlFor="password">Senha *</label>
                        <FormInputField id="password" type="password" name="password" placeholder="..." />
                        <ErrorMessage name="password" component="p" className={style.errorMessage}/>
                    </div>
                    <div className={style.itemForm}>
                        <label htmlFor="confirmPassword">Confirma Senha *</label>
                        <FormInputField id="confirmPassword" type="password" name="confirmPassword" placeholder="..." />
                        <ErrorMessage name="confirmPassword" component="p" className={style.errorMessage}/>
                    </div>
                </div>
                <ButtonToConfirm type="submit" icon="Realizar Cadastrar" />
            </Form>
        </Formik>
    )
}