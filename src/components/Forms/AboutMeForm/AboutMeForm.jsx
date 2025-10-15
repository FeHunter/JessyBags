import { Form, Formik, ErrorMessage } from "formik"
import style from "./AboutMeForm.module.css"
import { ButtonToConfirm } from "../../Buttons/Buttons"
import * as yup from "yup"
import { toast } from "react-toastify"
import { useState } from "react"
import { FormSection } from "../FormSection"
import { ItemForm } from "../ItemForm"
import { FormInputField } from "../FormInputField"

export function AboutMeForm({ initialValues, readValues }) {
    const [aboutMeImage, setAboutImage] = useState(null)
    const [sliderImages, setSliderImages] = useState([])
    const [isUploading, setIsUploading] = useState(false)

    const validationForm = yup.object({
        description: yup.string().required().min(10),
    })

    return (
        <Formik
            initialValues={initialValues ? initialValues : { description: '', photosGallery: [] }}
            validationSchema={validationForm}
            onSubmit={(values)=>{

            }}
        >
            <Form className={style.formContent}>
                <FormSection label={'Sobre a Empresa'}>
                    <ItemForm>
                        <label htmlFor="description">Descrição sobre a empresa</label>
                        <FormInputField
                            id="description"
                            name="description"
                            as="textarea"
                            style={{ whiteSpace: 'pre-wrap' }}
                        />
                        <ErrorMessage name="description" component="p" className={style.errorMessage} />
                    </ItemForm>
                </FormSection>
                <ButtonToConfirm type="submit" icon="Update" disabled={isUploading} /> {/* Desativa o botão durante o upload */}
            </Form>
        </Formik>
    )
}
