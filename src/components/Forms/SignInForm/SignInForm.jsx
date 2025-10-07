import style from './SignInForm.module.css'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import { useState } from 'react'
import * as yup from 'yup'

// firebase
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import PagesRoutes from '../../../assets/PagesRoutes'
import { toast, ToastContainer } from 'react-toastify'

export function SignInForm (){

    const navigate = useNavigate()
    const [loading, setloading] = useState(false)

    // create account with e-mail and password
    function createAccountEmailPassword (email, password){
        const auth = getAuth()
        createUserWithEmailAndPassword(auth, email, password)
        .then((Credential) => {
            navigate(PagesRoutes.Cart)
        }).catch((error) => {
            console.log(`Error code: ${error.code} | Error Messaage: ${error.message}`)
            toast("Erro ao cadastrar usuário, tente novamente.")
        }).finally (()=>{
            setloading(false)
        })
    }

    // validation
    const registrationSchema = yup.object({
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
            initialValues={{ email: '', password: '', confirmPassword: '' }}
            validationSchema={registrationSchema}
            onSubmit={(values) => {
                if (!loading){
                    createAccountEmailPassword(values.email, values.password)
                    setloading(true)
                }
            }}
        >
            <Form className={style.formContent}>
                <ToastContainer/>
                <div style={{width: '100%', marginBottom: '20px'}} onClick={()=>{setloading(false)}}>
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
                    <div className={style.itemForm}>
                        <label htmlFor="confirmPassword">Confirma Senha *</label>
                        <Field id="confirmPassword" type="password" name="confirmPassword" placeholder="..." className={style.fieldInput} />
                        <ErrorMessage name="confirmPassword" component="p" className={style.errorMessage}/>
                    </div>
                </div>
                <ButtonToConfirm type="submit" icon="Realizar Cadastrar" />
            </Form>
        </Formik>
    )
}