import { ErrorMessage, Field, Form, Formik } from "formik";
import style from './AdditionalButtons.module.css'
import * as yup from 'yup'
import { ButtonToConfirm } from "../../Buttons/Buttons";
import { FormSection } from "../FormSection";
import { ItemForm } from "../ItemForm";
import { FormInputField } from "../FormInputField";
import { useEffect, useState } from "react";
import { Loading } from "../../../assets/Loading";
import { SelectOnTableWhere } from "../../../services/supabase/supabaseActions";
import { AdminCallEdgeFunctionActions } from "../../../services/supabase/supabaseEdgeFunctionsCall";
import { toast } from "react-toastify";

export function AdditionalButtons ({user}){

    const [loading, setLoading] = useState(true)

    const [options, setOptions] = useState({
        whatsapp_button : {
            enable: false,
            text: ''
        },
        instagram_button : {
            enable: false,
            text: '',
            handle: ''
        }
    })

    useEffect(()=>{ LoadDataOnDB() }, [])
    const LoadDataOnDB = async () => {
        try {
            setLoading(true)
            const data = await SelectOnTableWhere('storeTest_site_options', 'additional_buttons', '', '', true)
            if (data.additional_buttons) setOptions(data.additional_buttons)
        }catch (error) {
            console.log(`error: ${error.message}`)
            setLoading(false)
        }finally {
            setLoading(false)
        }
    }

    const SaveDataOnDB = async (values) => {
        try {
            setLoading(true)
            // validation
            if (values.whatsapp_button.enable === true && (!values.whatsapp_button.text || values.whatsapp_button?.text === '')) {
                toast('Nome para o botão WhatsApp é necessário.')
                return
            }
            if (values.instagram_button.enable === true) {
                if (!values.instagram_button.handle || values.instagram_button?.handle === ''){
                    toast('Handle para o usuário do Instagram deve ser preenchido')
                    return
                }
                if (!values.instagram_button.text || values.instagram_button?.text === ''){
                    toast('Nome para o botão Instagram é necessário.')
                    return
                }
            }
            const res = await AdminCallEdgeFunctionActions('additional_buttons', user.email, values)
        }catch (error) {
            console.log(`error: ${error.message}`)
            setLoading(false)
        }finally {
            setLoading(false)
        }
    }

    return (<>{
        !loading && 
        <Formik
            initialValues={options}
            onSubmit={(values)=>{
                SaveDataOnDB(values)
            }}
        >
            <Form className={style.formContent}>
                <p>Estes botões irão aparecer junto ao botão de comprar, como alternativas para venda.</p>
                <FormSection label={'Vender pelo WhatsApp'}>
                    <ItemForm>
                        <div className={style.checkboxOption}>
                            <label htmlFor="whatsapp_button.enable">Exibir botão WhatsApp</label>
                            <FormInputField id="whatsapp_button.enable" name="whatsapp_button.enable" type='checkbox' />
                        </div>
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="whatsapp_button.text">Nome para o botão</label>
                        <FormInputField id="whatsapp_button.text" name="whatsapp_button.text" placeholder='Comprar pelo WhatsApp...' />
                    </ItemForm>
                    <p>O número de telefone que irá receber as mensagens será o informado no formulário de contato. O botão do WhatsApp só irá ser visível quando o usuário estiver logado.</p>
                </FormSection>
                <FormSection label={'Vender pelo Instagram'}>
                    <ItemForm>
                        <div className={style.checkboxOption}>
                            <label htmlFor="instagram_button.enable">Exibir botão Instagram</label>
                            <FormInputField id="instagram_button.enable" name="instagram_button.enable" type='checkbox' />
                        </div>
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="instagram_button.text">Nome para o botão</label>
                        <FormInputField id="instagram_button.text" name="instagram_button.text" placeholder='Comprar pelo Instagram...' />
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="instagram_button.handle">Nome/@ handle do usuário</label>
                        <FormInputField id="instagram_button.handle" name="instagram_button.handle" />
                    </ItemForm>
                </FormSection>
                <ButtonToConfirm type="submit" icon="Atualizar" />
            </Form>
        </Formik>
        ||
        <Loading />
    }</>)
}