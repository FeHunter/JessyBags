import { ErrorMessage, Form, Formik } from 'formik'
import style from './InputTermForm.module.css'
import { FormSection } from '../FormSection'
import { ItemForm } from '../ItemForm'
import { FormInputField } from '../FormInputField'
import { ButtonToConfirm } from '../../Buttons/Buttons'

export function InputTermForm ({ initialValues, title, placeholderButton, handleSubmit }) {
    return (
        <section>
            <Formik
                initialValues={ initialValues || { form_title: '', form_text: '' }}
                onSubmit={(values) => {
                    handleSubmit(values)
                }}
                enableReinitialize={true}
            >
                { formik => {
                    return (
                        <Form className={style.formContainer} >
                            <FormSection label={title} >
                                <ItemForm>
                                    <FormInputField id="form_title" name="form_title" type="text"  placeholder="Título do termo..." />
                                    <ErrorMessage name="form_title" component="p" className={style.errorMessage}/>
                                </ItemForm>
                                <ItemForm>
                                    <FormInputField id="form_text" name="form_text"
                                        type="text" as="textarea" rows="15"
                                        placeholder="Descrição completa do termo..."
                                    />
                                    <ErrorMessage name="form_text" component="p" className={style.errorMessage}/>
                                </ItemForm>
                                <ButtonToConfirm type={'submit'} icon={placeholderButton} title={placeholderButton} />
                            </FormSection>
                        </Form>
                    )
                    }
                }
            </Formik>
        </section>
    )
}