import { Formik, Form } from 'formik'
import style from './userProfileForm.module.css'
import { ItemForm } from '../ItemForm'
import { FormInputField } from '../FormInputField'
import * as yup from 'yup'
import { ButtonToConfirm } from '../../Buttons/Buttons'

export function UserProfileForm () {

    const brazilPhoneRegex = /^(?:\+?55\s*)?(?:\(?\d{2}\)?\s*)?(?:9\d{4}[-\s]?\d{4}|\d{4}[-\s]?\d{4})$/;
    const validaiton = yup.object().shape({
        user_phone: yup.string()
          .required('Telefone é obrigatório')
          .test('format-br', 'Telefone inválido (use um número BR com DDD)', (value) =>
            value ? brazilPhoneRegex.test(value) : false
          )
        
    })

    const default_img = 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'

    return (
        <Formik>
            <Form className={style.formContainer}>
                <div>
                    <span>
                    <img src={default_img} className={style.userFormProfile} alt={`user_name_image`} srcset="user_name_image" />
                    </span>
                </div>
                <ItemForm>
                    
                </ItemForm>507 - 
                <ItemForm>
                    <label htmlFor="user_name">Nome</label>
                    <FormInputField id="user_name" type="text" name="user_name" placeholder="Nome de usuário" />
                </ItemForm>
                <ItemForm>
                    <label htmlFor="user_phone">Telefone</label>
                    <FormInputField id="user_phone" type="phone" name="user_phone" placeholder="(11) 9 0000-0000" />
                </ItemForm>
                
                <ButtonToConfirm icon={'Salvar'} onClick={()=>{}} />
            </Form>
        </Formik>
    )
} 