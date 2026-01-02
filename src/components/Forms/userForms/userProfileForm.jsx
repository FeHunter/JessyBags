import { Formik, Form, ErrorMessage } from 'formik'
import style from './userProfileForm.module.css'
import { ItemForm } from '../ItemForm'
import { FormInputField } from '../FormInputField'
import * as yup from 'yup'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import { useEffect, useState } from 'react'
import { UserFormContainer } from './userFormContainer'
import { toast, ToastContainer } from 'react-toastify'
import { supabase } from '../../../services/supabase/supabaseClient'
import { LoadIndicator } from '../../LoadIndicator/LoadIndicator'

export function UserProfileForm ({initialData}) {

    const [isSending, setIsSending] = useState(false)
    const [initialValues, setInitialValues] = useState(
        initialData && initialData ||
        { name: '', phone: '', }
    )

    // update loaded data from profile
    useEffect(()=>{
        if (initialData){
            setInitialValues(initialData)
            setCurrentImg(initialData.image_url)
        }
    }, [initialData])

    // profile images
    const [currentImg, setCurrentImg] = useState(null)
    const [newImg, setNewImg] = useState(null)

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
    })

     const SaveOnDB = async (values) => {
        try {
            toast('Salvando atualizações...')
            setIsSending(true)

            const { data: { session } } = await supabase.auth.getSession()

            if (!session) {
                toast('Usuário não autenticado')
                return
            }

            const formData = new FormData()
            formData.append('name', values.name)
            formData.append('phone', values.phone)
            if (newImg) formData.append('file', newImg)

            const SUPABASE_URL = 'https://jrxdgxvgbwkzclwryzmn.supabase.co'

            const resp = await fetch(`${SUPABASE_URL}/functions/v1/userProfileForm`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${session.access_token}`
                },
                body: formData
            })
            
            if (!resp.ok){
                console.log(resp.json().then((res)=>{console.log(res)}))
                toast("Algo deu errado, tente novamente.")
                setIsSending(false)
            }

        } catch (err) {
            console.log(`Erro on call edge function: ${err.message}`)
            toast('Algo deu errado, tente novamente.')
            setIsSending(false)
        } finally {
            setIsSending(false)
            // window.location.reload()
        }
    }

    const default_img = 'https://img.freepik.com/premium-vector/user-profile-icon-circle_1256048-12499.jpg'

    return (
        <UserFormContainer title={'Perfil'} >
            <Formik
                initialValues={initialValues}
                enableReinitialize
                validationSchema={validaiton}
                onSubmit={(values)=>{
                    if (!isSending) SaveOnDB(values)
                }}
            >
                <Form className={style.formContainer}>
                    {isSending && <LoadIndicator/> || <>
                        <ToastContainer/>
                        <section className={style.profileContainer}>
                            <div className={style.profilePhoto}>
                                <div className={style.profilesPhotos}>
                                    <img src={currentImg && currentImg || default_img} className={style.userFormProfile} />
                                    <i class="fa-solid fa-arrow-right-long"></i>
                                    <img src={newImg && URL.createObjectURL(newImg) || default_img} className={style.userFormProfile} />
                                </div>
                                <span className={style.inputSelectPhoto}>
                                    <label htmlFor="selectProfilePhoto">Adicionar Foto</label>
                                    <input type="file" id="selectProfilePhoto" name="Selecionar Foto"
                                        onChange={(e)=>{ setNewImg(e.target.files[0]) }}
                                    />
                                </span>
                            </div>
                            <div className={style.profileText}>
                                <ItemForm>
                                    <label htmlFor="name">Nome</label>
                                    <FormInputField id="name" type="text" name="name" placeholder="Nome de usuário" />
                                    <ErrorMessage name="name" component="p" className={style.errorMessage} />
                                </ItemForm>
                                <ItemForm>
                                    <label htmlFor="phone">Telefone</label>
                                    <FormInputField id="phone" type="phone" name="phone" placeholder="(11) 9 0000-0000" />
                                    <ErrorMessage name="phone" component="p" className={style.errorMessage} />
                                </ItemForm>
                            </div>
                        </section>
                        <span className={style.button}>
                            <ButtonToConfirm type={'submit'} icon={'Salvar'} onClick={()=>{}} />
                        </span>
                    </>}
                </Form>
            </Formik>
        </UserFormContainer>
    )
} 