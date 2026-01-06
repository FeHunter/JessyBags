import { useState } from 'react'
import style from './userAddressForm.module.css'
import { UserFormContainer } from './userFormContainer'
import { Formik, ErrorMessage, Form } from 'formik'
import { ItemForm } from '../ItemForm'
import { FormInputField } from '../FormInputField'
import * as yup from 'yup'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import { toast, ToastContainer } from 'react-toastify'
import { supabase } from '../../../services/supabase/supabaseClient'
import { LoadIndicator } from '../../LoadIndicator/LoadIndicator'

export function UserAddressForm ({initialData, readValues}){

    const [isSending, setIsSending] = useState(false)
    const [initialValues, setInitialValues] = useState(
        initialData ||
        {
            cep: '',
            street: '',
            number: '',
            complement: '',
            neighborhood: '',
            city: '',
            state: ''
        }
    )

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
        // Endereço
        cep: yup
        .string()
        .required('Informe o CEP, somente números.')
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

    const SaveOnDB = async (values) => {
        try {
            toast('Salvando endereço...')
            setIsSending(true)

            const { data: { session } } = await supabase.auth.getSession()
            if (!session) {
                toast('Usuário não autenticado')
                return
            }

            const SUPABASE_URL = 'https://jrxdgxvgbwkzclwryzmn.supabase.co'
            const resp = await fetch(`${SUPABASE_URL}/functions/v1/userAddressForm`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${session.access_token}`, },
                body: JSON.stringify(values)
            })

            if (!resp.ok){
                console.log(resp.json().then((res)=>{console.log(res)}))
                toast("Algo deu errado, tente novamente.")
                setIsSending(false)
            }

        }catch (err) {
            console.log('Erro ao salvar endereço:', err?.message)
            toast('Erro ao salvar endereço.')
        }finally {
            setIsSending(false)
            window.location.reload()
        }
    }

    const ReturnValues = (values) => {
        readValues(values)
    }

    return (
        <UserFormContainer>
            <Formik
                initialValues={initialValues}
                validationSchema={validaiton}
                enableReinitialize
                onSubmit={(values)=>{
                    ReturnValues(values)
                    // if (!isSending) SaveOnDB(values)
                }}
            >
            {(formik) => { return <Form className={style.formContainer}>
                {isSending && <LoadIndicator/> ||
                <>
                    <div className={style.addressForm}>
                        <div>
                            <ItemForm>
                                <label htmlFor="cep">CEP</label>
                                <FormInputField
                                    id="cep"
                                    type="text"
                                    name="cep"
                                    placeholder="CEP"
                                    value={formik.values.cep}
                                    onChange={ async (e) => {
                                        formik.handleChange(e) // get formik values updated
                                        // normalize cep values
                                        const raw = e.target.value
                                        const cep = raw.replace(/\D/g, '')
                                        // only search for address with it've at least lenght of 8
                                        if (cep.length === 8) {
                                            const address = await cepVerify(cep)
                                            if (address) {
                                                // update values to inputs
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
                                <label htmlFor="street">Rua</label>
                                <FormInputField id="street" type="text" name="street" placeholder="Rua" />
                                <ErrorMessage name="street" component="p" className={style.errorMessage} />
                            </ItemForm>
                            <ItemForm>
                                <label htmlFor="number">Número</label>
                                <FormInputField id="number" type="text" name="number" placeholder="Número" />
                                <ErrorMessage name="number" component="p" className={style.errorMessage} />
                            </ItemForm>
                            <ItemForm>
                                <label htmlFor="complement">Complemento (opcional)</label>
                                <FormInputField id="complement" type="text" name="complement" placeholder="Complemento" />
                                <ErrorMessage name="complement" component="p" className={style.errorMessage} />
                            </ItemForm>
                        </div>
                        <div>
                            <ItemForm>
                                <label htmlFor="neighborhood">Bairro</label>
                                <FormInputField id="neighborhood" type="text" name="neighborhood" placeholder="Bairro" />
                                <ErrorMessage name="neighborhood" component="p" className={style.errorMessage} />
                            </ItemForm>
                            <ItemForm>
                                <label htmlFor="city">Cidade</label>
                                <FormInputField id="city" type="text" name="city" placeholder="Cidade" />
                                <ErrorMessage name="city" component="p" className={style.errorMessage} />
                            </ItemForm>
                            <ItemForm>
                                <label htmlFor="state">Estado</label>
                                <FormInputField id="state" type="text" name="state" placeholder="Estado" />
                                <ErrorMessage name="state" component="p" className={style.errorMessage} />
                            </ItemForm>
                        </div>
                    </div>
                    <span className={style.button}>
                        <ButtonToConfirm type={'submit'} icon={'Salvar'} onClick={()=>{}} />
                    </span>
                </>}
                </Form> }}
            </Formik>
        </UserFormContainer>
    )
}