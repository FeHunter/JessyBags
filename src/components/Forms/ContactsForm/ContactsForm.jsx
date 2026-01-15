import { ErrorMessage, Field, Form, Formik } from "formik";
import style from './ContactsForm.module.css'
import * as yup from 'yup'
import { ButtonToConfirm } from "../../Buttons/Buttons";
import { FormSection } from "../FormSection";
import { ItemForm } from "../ItemForm";
import { FormInputField } from "../FormInputField";
import { useEffect, useState } from "react";
import { Loading } from "../../../assets/Loading";
import { InsertOnTable, SelectOnTableWhere } from "../../../services/supabase/supabaseActions";

export function ContactsForm ({initialValues, readValues}){

    const [loading, setLoading] = useState(true)

    const [options, setOptions] = useState({
        additional_button_1 : {
            name: '',
            link: ''
        },
        additional_button_2 : {
            name: '',
            link: ''
        },
        dm_button: {
            name: '',
            msg: '',
            link: '',
        }
    })

    useEffect(()=>{ LoadDataOnDB() }, [])
    const LoadDataOnDB = async () => {
        try {
            setLoading(true)
            const data = await SelectOnTableWhere('storeTest_site_options', 'sales_options', '', '', true)
            if (data.sales_options) setOptions(JSON.parse(data.sales_options))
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
            await InsertOnTable('storeTest_site_options', {sales_options: JSON.stringify(values)}, ['config_id'])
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
                <FormSection label={'Botão adicional ( 1 )'}>
                    <ItemForm>
                        <label htmlFor="additional_button_1_name">Nome do Botão</label>
                        <FormInputField id="additional_button_1_name" name="additional_button_1_name" placeholder="Chamar no DM (Vendas no Instagram)" />
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="additional_button_1_link">Link para o redirecionamento</label>
                        <FormInputField id="additional_button_1_link" name="additional_button_1_link" placeholder="https://www.instagram.com/direct/t/<username>/" />
                    </ItemForm>
                </FormSection>
                <FormSection label={'Botão adicional ( 2 )'}>
                    <ItemForm>
                        <label htmlFor="additional_button_2_name">Nome do Botão</label>
                        <FormInputField id="additional_button_2_name" name="additional_button_2_name" placeholder="Chamar no Whats... (Vendas no WhataApp)" />
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="additional_button_2_link">Link para o redirecionamento</label>
                        <FormInputField id="additional_button_2_link" name="additional_button_2_link" placeholder="https://www.whatsapp.com/direct/t/<username>/" />
                    </ItemForm>
                </FormSection>
                <ButtonToConfirm type="submit" icon="Atualizar" />
            </Form>
        </Formik>
        ||
        <Loading />
    }</>)
}