import { Formik, Form, ErrorMessage } from 'formik'
import style from './userProfileForm.module.css'
import { ItemForm } from '../ItemForm'
import { FormInputField } from '../FormInputField'
import * as yup from 'yup'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

export function UserProfileForm () {

    const [initialValues, setInitialValues] = useState({
        name: '',
        phone: '',
        cep: '',
        street: '',
        number: '',
        complement: '',
        neighborhood: '',
        city: '',
        state: ''
    })

    // Get address using 'cep'
    const cepVerify = async (cep) => {
        if (cep !== '' && cep.length === 8) {
            const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
            if (!res.ok) throw new Error(`HTTP ${res.status}`)
            const data = await res.json()
            // apply address
            const address = {
                street: data.logradouro,
                neighborhood: data.bairro,
                city: data.localidade,
                state: data.estado
            }
            return address
        }
    }

    const validaiton = yup.object().shape({
        // Identificação
        name: yup
        .string()
        .trim()
        .required('Informe o nome de usuário.')
        .min(2, 'O nome precisa ter ao menos 2 caracteres.')
        .max(60, 'O nome pode ter no máximo 60 caracteres.'),
    
        phone: yup
        .string()
        .required('Informe o telefone celular.')
        .test(
            'len',
            'Telefone deve ter 11 dígitos (DDD + 9 + número).',
            (v) => !!v && v.length === 11
        )
        .test(
            'starts-with-9',
            'O número deve começar com 9 após o DDD (celular).',
            (v) => !!v && v.length === 11 && v.slice(2, 3) === '9'
        ),
    
        // Endereço
        cep: yup
        .string()
        .required('Informe o CEP.')
        .length(8, 'CEP deve ter 8 dígitos.'),
    
        street: yup
        .string()
        .trim()
        .required('Informe a rua/logradouro.')
        .min(2, 'Rua muito curta.'),
    
        number: yup
        .string()
        .trim()
        .required('Informe o número.')
        .test(
            'valid-number-or-sn',
            'Número inválido. Use um número (ex.: 123) ou "S/N".',
            (v) => {
            const val = (v || '').toUpperCase()
            if (val === 'S/N' || val === 'SN' || val === 'S.N.') return true
            // aceita 1–10 caracteres alfanuméricos + / e -
            return /^[0-9A-Za-z\/\-]{1,10}$/.test(val)
            }
        ),
    
        complement: yup
        .string()
        .trim()
        .nullable()
        .max(60, 'Complemento pode ter no máximo 60 caracteres.'),
    
        neighborhood: yup
        .string()
        .trim()
        .required('Informe o bairro.')
        .min(2, 'Bairro muito curto.'),
    
        city: yup
        .string()
        .trim()
        .required('Informe a cidade.')
        .min(2, 'Cidade muito curta.'),
    })

    const default_img = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png'

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validaiton}
            onSubmit={(values)=>{
                console.log(values)
            }}
        > {(formik) => (
        <Form className={style.formContainer}>
                <section className={style.profileContainer}>
                    <div className={style.profilePhoto}>
                        <img src={default_img} className={style.userFormProfile} alt={`user_name_image`} srcset="user_name_image" />
                    </div>
                    <div className={style.profileText}>
                        <ItemForm>
                            <FormInputField id="name" type="text" name="name" placeholder="Nome de usuário" />
                            <ErrorMessage name="name" component="p" className={style.errorMessage} />
                        </ItemForm>
                        <ItemForm>
                            <FormInputField id="phone" type="phone" name="phone" placeholder="(11) 9 0000-0000" />
                            <ErrorMessage name="phone" component="p" className={style.errorMessage} />
                        </ItemForm>
                    </div>
                </section>
                <section className={style.addressContainer}>
                    <p>Endereço para entrega</p>
                    <div className={style.addressForm}>
                        <div>
                            <ItemForm>
                                <FormInputField
                                    id="cep"
                                    type="text"
                                    name="cep"
                                    placeholder="CEP"
                                    value={formik.values.cep}
                                    onChange={ async (e) => {
                                        formik.handleChange(e) // mantém Formik

                                        // Normaliza cep: remove não dígitos
                                        const raw = e.target.value
                                        const cep = raw.replace(/\D/g, '')

                                        // Só busca/atualiza quando CEP completo (8 dígitos)
                                        if (cep.length === 8) {
                                            const address = await cepVerify(cep) // sua função sincrona
                                            if (address) {
                                                // Atualize campos individualmente (mais seguro que setValues em digitação)
                                                formik.setFieldValue('street', address.street)
                                                formik.setFieldValue('neighborhood', address.neighborhood)
                                                formik.setFieldValue('city', address.city)
                                                formik.setFieldValue('state', address.state)
                                            }
                                        }
                                    }}
                                    onBlur={formik.handleBlur}
                                />
                                <ErrorMessage name="cep" component="p" className={style.errorMessage} />
                            </ItemForm>
                            <ItemForm>
                                <FormInputField id="street" type="text" name="street" placeholder="Rua"
                                    
                                />
                                <ErrorMessage name="street" component="p" className={style.errorMessage} />
                            </ItemForm>
                            <ItemForm>
                                <FormInputField id="number" type="text" name="number" placeholder="Número"
                                
                                />
                                <ErrorMessage name="number" component="p" className={style.errorMessage} />
                            </ItemForm>
                            <ItemForm>
                                <FormInputField id="complement" type="text" name="complement" placeholder="Complemento"
                                
                                />
                                <ErrorMessage name="complement" component="p" className={style.errorMessage} />
                            </ItemForm>
                        </div>
                        <div>
                            <ItemForm>
                                <FormInputField id="neighborhood" type="text" name="neighborhood" placeholder="Bairro"
                            
                                />
                                <ErrorMessage name="neighborhood" component="p" className={style.errorMessage} />
                            </ItemForm>
                            <ItemForm>
                                <FormInputField id="city" type="text" name="city" placeholder="Cidade"
                                
                                />
                                <ErrorMessage name="city" component="p" className={style.errorMessage} />
                            </ItemForm>
                            <ItemForm>
                                <FormInputField id="state" type="text" name="state" placeholder="Estado"
                            
                                />
                                <ErrorMessage name="city" component="p" className={style.errorMessage} />
                            </ItemForm>
                        </div>
                    </div>
                </section>
                <span className={style.confirmButton}>
                    <ButtonToConfirm type={'submit'} icon={'Salvar'} onClick={()=>{}} />
                </span>
            </Form>
            )}
        </Formik>
    )
} 