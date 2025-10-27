import { Formik, Form, Field, ErrorMessage } from 'formik'
import style from './SocialMediaForm.module.css'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import * as yup from 'yup'
import { FormSection } from '../FormSection';
import { ItemForm } from '../ItemForm';
import { FormInputField } from '../FormInputField';
import { useEffect, useState } from 'react';
import { InsertOnTable, SelectOnTableWhere } from '../../../services/supabase/supabaseActions';
import { Loading } from '../../../assets/Loading';

export function SocialMediaForm (){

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

    useEffect(()=>{ LoadDataFromDB() },[])
    const LoadDataFromDB = async () => {
        try {
            setLoading(true)
            const data = await SelectOnTableWhere('storeTest_site_options', 'social_networks', '', '', true)
            if (data.social_networks) setRedes(JSON.parse(data.social_networks))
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
            await InsertOnTable('storeTest_site_options', {social_networks: JSON.stringify(values)}, ['config_id'])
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
                    <FormSection label={'Telefone para contato'} >
                        <ItemForm>
                            <label htmlFor="phone.name">Nome</label>
                            <FormInputField id="phone.name" name="phone.name" placeholder="WhatsApp" />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="phone.link">Número</label>
                            <FormInputField id="phone.link" name="phone.link" placeholder="(11) 9 1234-5678" />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="phone.icon">Icon do Font Awesome</label>
                            <FormInputField id="phone.icon" name="phone.icon" placeholder='<i class="fa-brands fa-whatsapp"></i>' />
                        </ItemForm>
                    </FormSection>
                    <FormSection label={'E-mail'} >
                        <ItemForm>
                            <label htmlFor="email.name">Nome da rede</label>
                            <FormInputField id="email.name" name="email.name" placeholder="email@gmail.com" />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="email.link">Link</label>
                            <FormInputField id="email.link" name="email.link" placeholder="mailto: email@gmail.com" />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="email.icon">Icon do Font Awesome</label>
                            <FormInputField id="email.icon" name="email.icon" placeholder='<i class="fa-brands fa-email"></i>' />
                        </ItemForm>
                    </FormSection>
                    <FormSection label={'Rede Social'} >
                        <ItemForm>
                            <label htmlFor="social_network.name">Nome da rede</label>
                            <FormInputField id="social_network.name" name="social_network.name" placeholder="https://www.instagram.com/" />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="social_network.link">Link</label>
                            <FormInputField id="social_network.link" name="social_network.link" placeholder="https://www.instagram.com/" />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="social_network.icon">Icon do Font Awesome</label>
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