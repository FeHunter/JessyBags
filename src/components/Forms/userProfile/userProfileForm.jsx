import { Formik, Form } from 'formik'
import style from './userProfileForm.module.css'
import { ItemForm } from '../ItemForm'
import { FormInputField } from '../FormInputField'
import * as yup from 'yup'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import { useEffect, useState } from 'react'

export function UserProfileForm () {

    const [cep, setCep] = useState('')
    const [addressByCep, setAddressByCep] = useState('')

    useEffect(()=>{
        cepVerify()
    }, [cep])
    const cepVerify = async () => {
        if (cep) {
            try {
                const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                if (data) setAddressByCep(data)
                console.log(data)
            }catch(err){
                console.log(err.message)
            }
        }
    }

    const brazilPhoneRegex = /^(?:\+?55\s*)?(?:\(?\d{2}\)?\s*)?(?:9\d{4}[-\s]?\d{4}|\d{4}[-\s]?\d{4})$/;
    const validaiton = yup.object().shape({
        user_phone: yup.string()
          .required('Telefone é obrigatório')
          .test('format-br', 'Telefone inválido (use um número BR com DDD)', (value) =>
            value ? brazilPhoneRegex.test(value) : false
          )
        
    })

    const default_img = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png'

    return (
        <Formik>
            <Form className={style.formContainer}>
                <section className={style.profileContainer}>
                    <div className={style.profilePhoto}>
                        <img src={default_img} className={style.userFormProfile} alt={`user_name_image`} srcset="user_name_image" />
                    </div>
                    <div className={style.profileText}>
                        <FormInputField id="user_name" type="text" name="user_name" placeholder="Nome de usuário" />
                        <FormInputField id="user_phone" type="phone" name="user_phone" placeholder="(11) 9 0000-0000" />
                    </div>
                </section>
                <section className={style.addressContainer}>
                    <p>Endereço para entrega</p>
                    <div className={style.addressForm}>
                        <FormInputField id="cep" type="text" name="cep" placeholder="CEP" onChange={(e)=>{ setCep(e.target.value) }} />
                        <FormInputField id="rua" type="text" name="rua" placeholder="Rua" />
                        <FormInputField id="numero" type="text" name="numero" placeholder="Número" />
                        <FormInputField id="complemento" type="text" name="complemento" placeholder="Complemento" />
                        <FormInputField id="bairro" type="text" name="bairro" placeholder="Bairro" />
                        <FormInputField id="cidade" type="text" name="cidade" placeholder="Cidade" />
                        <FormInputField id="estado" type="text" name="estado" placeholder="Estado" />
                    </div>
                </section>
                <span className={style.confirmButton}>
                    <ButtonToConfirm icon={'Salvar'} onClick={()=>{}} />
                </span>
            </Form>
        </Formik>
    )
} 