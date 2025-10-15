import { ErrorMessage, Field, Form, Formik } from "formik";
import style from './ContactsForm.module.css'
import * as yup from 'yup'
import { ButtonToConfirm } from "../../Buttons/Buttons";
import { FormSection } from "../FormSection";
import { ItemForm } from "../ItemForm";
import { FormInputField } from "../FormInputField";

export function ContactsForm ({initialValues, readValues}){

    const validation = yup.object({
        email: yup.string().required(),
        phone1: yup.number(),
        phone2: yup.number(),
    })

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validation}
            onSubmit={(values)=>{
                readValues(values)
            }}
        >
            <Form className={style.formContent}>
                <FormSection label={'Informações de Contato'}>
                <ItemForm>
                    <label htmlFor="email">E-mail</label>
                    <FormInputField id="email" name="email" placeholder="e-mail" />
                    <ErrorMessage name="email" component="p" className={style.errorMessage} />
                </ItemForm>
                <ItemForm>
                    <label htmlFor="phone1">Telefone 1</label>
                    <FormInputField id="phone1" name="phone1" placeholder="número do telefone (1)" />
                    <ErrorMessage name="phone1" component="p" className={style.errorMessage} />
                </ItemForm>
                <ItemForm>
                    <label htmlFor="phone2">Telefone 2</label>
                    <FormInputField id="phone2" name="phone2" placeholder="número do telefone (2)" />
                    <ErrorMessage name="phone2" component="p" className={style.errorMessage} />
                </ItemForm>
                </FormSection>
                <ButtonToConfirm type="submit" icon="Atualizar" />
            </Form>
        </Formik>
    )
}