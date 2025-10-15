import { Formik, Form, Field, ErrorMessage } from 'formik'
import style from './SocialMediaForm.module.css'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import * as yup from 'yup'
import { FormSection } from '../FormSection';
import { ItemForm } from '../ItemForm';
import { FormInputField } from '../FormInputField';

export function SocialMediaForm ({initialValues, getValues}){

    const validateForm = yup.object({
        instagram: yup.string()
            .url('Por favor, insira um link válido para o Instagram')
            .matches(
                /^(https?:\/\/)?(www\.)?instagram\.com\/[a-zA-Z0-9(_)?]+\/?$/,
                'Por favor, insira um link válido para o Instagram'
            ),
        facebook: yup.string()
            .url('Por favor, insira um link válido para o Facebook')
            .matches(
                /^(https?:\/\/)?(www\.)?facebook\.com\/[a-zA-Z0-9(\.\_)?]+\/?$/,
                'Por favor, insira um link válido para o Facebook'
            ),
        tiktok: yup.string()
            .url('Por favor, insira um link válido para o TikTok')
            .matches(
                /^(https?:\/\/)?(www\.)?tiktok\.com\/@[a-zA-Z0-9(\.\_)?]+\/?$/,
                'Por favor, insira um link válido para o TikTok'
            ),
    });

    return (
        <Formik
            initialValues={initialValues ? initialValues : {instagram: '', facebook: '', tiktok: '' }}
            validationSchema={validateForm}
            onSubmit={(values)=>{
                getValues(values)
            }}
        >
            <Form className={style.formContent}>
                <FormSection label={'Redes sociais'} >
                    <ItemForm>
                        <label htmlFor="instagram">Instagram</label>
                        <FormInputField id="instagram" name="instagram" placeholder="https://www.instagram.com/" />
                        <ErrorMessage name="instagram" component="p" className={style.errorMessage} />
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="facebook">Facebook</label>
                        <FormInputField id="facebook" name="facebook" placeholder="https://www.facebook.com/" />
                        <ErrorMessage name="facebook" component="p" className={style.errorMessage} />
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="tiktok">TikTok</label>
                        <FormInputField id="tiktok" name="tiktok" placeholder="https://www.tiktok.com/@" />
                        <ErrorMessage name="tiktok" component="p" className={style.errorMessage} />
                    </ItemForm>
                </FormSection>
                <ButtonToConfirm type="submit" icon="Atualizar" />
            </Form>
        </Formik>
    )
}