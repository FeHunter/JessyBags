import style from './LoginForm.module.css'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { ButtonFormValidation } from '../../Buttons/Buttons'
import { useState } from 'react'

export function LoginForm (){

    const [isValid, setIsValid] = useState(false)

    // login with Google
    function LoginGoogle(){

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