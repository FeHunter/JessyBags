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
                <FormSection label={'Botão para vender pelo DM'}>
                    <ItemForm>
                        <label htmlFor="dm_button.name">Nome para o botão</label>
                        <FormInputField id="dm_button.name" name="dm_button.name" placeholder="Chamar no DM" />
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="dm_button.link">Link para redirecionamento</label>
                        <FormInputField id="dm_button.link" name="dm_button.link" placeholder="https://www.instagram.com/direct/t/<username>/" />
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="dm_button.msg">Messagem para padrão (*Somente WhatsApp)</label>
                        <FormInputField id="dm_button.msg" name="dm_button.msg" placeholder="Olá estou interessada no produto X" />
                    </ItemForm>
                </FormSection>
                <ButtonToConfirm type="submit" icon="Atualizar" />
            </Form>
        </Formik>
        ||
        <Loading />
    }</>)
}