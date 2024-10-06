import style from './SignInForm.module.css'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { ButtonFormValidation } from '../../Buttons/Buttons'
import { useState } from 'react'

export function SignInForm (){

    const [isValid, setIsValid] = useState(false)

    return (
        <Formik
            initialValues={{ name: '', phone: '', email: '', password: '', comfirmPassword: '' }}
        >
            <Form className={style.formContent}>
                <div style={{width: '100%'}} onClick={()=>{setIsValid(false)}}>
                    <div className={style.itemForm}>
                        <label htmlFor="name">Nome *</label>
                        <Field id="name" type="text" name="name" placeholder="seu nome..." className={style.fieldInput} />
                        <ErrorMessage name="name" component="p" className={style.errorMessage}/>
                    </div>
                    <div className={style.itemForm}>
                        <label htmlFor="phone">Telefone *</label>
                        <Field id="phone" type="text" name="phone" placeholder="(00) 0 0000-0000)" className={style.fieldInput} />
                        <ErrorMessage name="phone" component="p" className={style.errorMessage}/>
                    </div>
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
                    <div className={style.itemForm}>
                        <label htmlFor="comfirmPassword">Confirma Senha *</label>
                        <Field id="comfirmPassword" type="text" name="comfirmPassword" placeholder="..." className={style.fieldInput} />
                        <ErrorMessage name="comfirmPassword" component="p" className={style.errorMessage}/>
                    </div>
                </div>
                <ButtonFormValidation isValid={isValid} label="Cadastrar" />
            </Form>
        </Formik>
    )
}