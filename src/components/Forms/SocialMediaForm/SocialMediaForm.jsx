import { Formik, Form, Field, ErrorMessage } from 'formik'
import style from './SocialMediaForm.module.css'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import * as yup from 'yup'
import { FormSection } from '../FormSection';
import { ItemForm } from '../ItemForm';
import { FormInputField } from '../FormInputField';
import { useEffect, useState } from 'react';
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions';
import { Loading } from '../../../assets/Loading';
import { AdminCallEdgeFunctionActions } from '../../../services/supabase/supabaseEdgeFunctionsCall';

export function SocialMediaForm ({user}){

    const [loading, setLoading] = useState(true)

    const [redes, setRedes] = useState({
        phone: {
            icon: '',
            name: '',
            link: ''
        },
        email: {
            icon: '',
            name: '',
            link: ''
        },
        social_network: {
            icon: '',
            name: '',
            link: ''
        }
    })
    const fontAwesomeLink = <a href="https://fontawesome.com/icons" target="_blank" rel="noopener noreferrer">Font Awesome</a>

    useEffect(()=>{ LoadDataFromDB() },[])
    const LoadDataFromDB = async () => {
        try {
            setLoading(true)
            const data = await SelectOnTableWhere('storeTest_site_options', 'social_networks', '', '', true)
            if (data.social_networks) setRedes(data.social_networks)
        }catch (error){
            console.log(`error: ${error.message}`)
            setLoading(false)
        }finally {
            setLoading(false)
        }
        
    }

    const SaveDataOnDB = async (values) => {
        try {
            setLoading(true)
            const res = await AdminCallEdgeFunctionActions('contactsandsocialmedia', user.email, values, null)
            console.log('res: ', res)
        }catch (error){
            console.log(`error: ${error.message}`)
            setLoading(false)
        }finally {
            setLoading(false)
        }
    }

    return (<>
        {!loading &&
            <Formik
                initialValues={redes}
                onSubmit={(values)=>{
                    SaveDataOnDB(values)
                }}
            >
                <Form className={style.formContent}>
                    <FormSection label={'Telefone para contato'} icon={<i class="fa-solid fa-phone"></i>} >
                        <ItemForm>
                            <label htmlFor="phone.name">Nome</label>
                            <FormInputField id="phone.name" name="phone.name" placeholder="WhatsApp" />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="phone.link">Número</label>
                            <FormInputField id="phone.link" name="phone.link" placeholder="(11) 9 1234-5678" />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="phone.icon">Icon do {fontAwesomeLink} </label>
                            <FormInputField id="phone.icon" name="phone.icon" placeholder='<i class="fa-brands fa-whatsapp"></i>' />
                        </ItemForm>
                    </FormSection>
                    <FormSection label={'E-mail'} icon={<i class="fa-solid fa-at"></i>} >
                        <ItemForm>
                            <label htmlFor="email.name">Nome da rede</label>
                            <FormInputField id="email.name" name="email.name" placeholder="email@gmail.com" />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="email.link">Link</label>
                            <FormInputField id="email.link" name="email.link" placeholder="mailto: email@gmail.com" />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="email.icon">Icon do {fontAwesomeLink}</label>
                            <FormInputField id="email.icon" name="email.icon" placeholder='<i class="fa-brands fa-email"></i>' />
                        </ItemForm>
                    </FormSection>
                    <FormSection label={'Rede Social'} icon={<i class="fa-solid fa-share-nodes"></i>} >
                        <ItemForm>
                            <label htmlFor="social_network.name">Nome da rede</label>
                            <FormInputField id="social_network.name" name="social_network.name" placeholder="https://www.instagram.com/" />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="social_network.link">Link</label>
                            <FormInputField id="social_network.link" name="social_network.link" placeholder="https://www.instagram.com/" />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="social_network.icon">Icon do {fontAwesomeLink}</label>
                            <FormInputField id="social_network.icon" name="social_network.icon" placeholder='<i class="fa-brands fa-instagram"></i>' />
                        </ItemForm>
                    </FormSection>
                    <ButtonToConfirm type="submit" icon="Atualizar" />
                </Form>
            </Formik>
            ||
            <Loading />
        }
    </>
    )
}