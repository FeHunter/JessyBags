import { Form, Formik, ErrorMessage } from "formik"
import style from "./AboutMeForm.module.css"
import { ButtonToConfirm } from "../../Buttons/Buttons"
import * as yup from "yup"
import { toast } from "react-toastify"
import { useEffect, useState } from "react"
import { FormSection } from "../FormSection"
import { ItemForm } from "../ItemForm"
import { FormInputField } from "../FormInputField"
import { FormInputImage } from "../FormInputImage"
import { LoadIndicator } from "../../LoadIndicator/LoadIndicator"

export function AboutMeForm() {

    const [loading, setLoading] = useState(false)
    const [contents, setContents] = useState([])
    const [contentText, setContentText] = useState({
        title: '',
        image: null,
        text: ''
    })
    const [inputImage, setInputImage] = useState(null)

    // USE EFFECT
    useEffect(()=>{
        if (loading){
            setTimeout(() => {
                setLoading(false)
            }, 500);
        }
    },[loading])


    // FUNCTIONS
    const AddContentToList = (values) => {
        try {
            setLoading(true)
            if (inputImage) values.image = inputImage
            let upt_list = contents
            upt_list.push(values)
            setContentText(upt_list)
        }catch(err){
            console.log('Erro on add content to list: ', err.message)
        }finally {
            setTimeout(() => {
                setContentText({
                    title: '',
                    image: null,
                    text: ''
                })
            }, 100);
        }
    }
    const RemoveContentFromList = (index) => {
        try {
            setLoading(true)
            let upt_list = contents
            upt_list.splice(index, 1)
            setContents(upt_list)
        }catch(err){
            console.log('Erro on remove content from list: ', err.message)
        }
    }

    return (
        <Formik
            initialValues={contentText}
            enableReinitialize={true}
            // validationSchema={validationForm}
            onSubmit={(values)=>{
                AddContentToList(values)
            }}
        >
            <>{ !loading &&
                <Form className={style.formContent}>
                    <FormSection label={'Adicione caixas de texto'}>
                        <ItemForm>
                            <label htmlFor="title">Título</label>
                            <FormInputField id="title" name="title" />
                            <ErrorMessage name="title" component="p" className={style.errorMessage} />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="text">Texto conteúdo</label>
                            <FormInputField id="text" name="text" as="textarea" style={{ whiteSpace: 'pre-wrap' }} />
                            <ErrorMessage name="text" component="p" className={style.errorMessage} />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="image"> Imagem Destaque </label>
                            <FormInputImage name="image" type="file"
                                onChange={(event) => {
                                    setInputImage(event.target.files[0])
                                }}
                            />
                            {inputImage && <>
                                <p>Imagem selecionada</p>
                                <div className={style.imagesPreview}>
                                    <img className={style.imgPreview} src={URL.createObjectURL(inputImage)} alt={`new_img_cover_preview`} />
                                </div>
                            </>}
                            <ErrorMessage name="image" component="p" className={style.errorMessage}/>
                        </ItemForm>
                        <ItemForm>
                            <ButtonToConfirm type="submit" icon="Adicionar" />
                        </ItemForm>
                    </FormSection>
                    <FormSection label={'Conteúdo'}>
                        <p>Caixas de texto</p>
                        {contents.length > 0 && contents.map((content, i)=>{
                            return (
                                <div key={`${content.title}_content_${i}`} className={style.contentPreviewBox} >
                                    { content?.image && <img src={URL.createObjectURL(content.image)} alt={`${content.title}_img_${i}`} className={style.imgPreview}  style={{width: '100px'}} /> }
                                    <div style={{ width: '50%' }}>
                                        <p style={{width: '100%', textAlign: 'left', fontWeight: 'bold'}} >{content.title}</p>
                                        <p style={{width: 'auto', textWrap: 'wrap'}} >{content.text}</p>
                                    </div>
                                    <button type="button" onClick={()=>{ RemoveContentFromList(i) }} >Remover</button>
                                </div>
                            )
                        })}
                    </FormSection>
                    <ButtonToConfirm type="button" icon="Salvar Todos" />
                </Form>
                || <LoadIndicator />
            }</>
        </Formik>
    )
}
