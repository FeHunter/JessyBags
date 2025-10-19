import style from "./AddItemForm.module.css"
import { ErrorMessage, Field, Form, Formik } from "formik"
import * as yup from "yup"
import { ButtonToConfirm } from "../../Buttons/Buttons"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { ItemForm } from "../ItemForm"
import { FormSection } from "../FormSection"
import { FormInputField } from "../FormInputField"
import { FormInputImage } from "../FormInputImage"
import { InsertImageOnStorage, InsertOnTable, SelectOnTableWhere } from "../../../services/supabase/supabaseActions"
import { FormAddTag } from "../FormAddTag"

export function AddItemForm ({toEdit}){

    const product = (toEdit && toEdit ||
    {
        name : '',
        about : '',
        price : '',
        status : 'disponivel',
        cover_img : '',
        images: null,
    })

    // tags
    const [tags, setTags] = useState(null)

    // Validation
    const statusVerify = ['disponivel', 'esgotado', 'sem estoque'] // Just like on the DB on supabase verify with constraint
    let schemaValidation = yup.object().shape({
        name: yup.string().required('Informe o nome do produto').min(4, "inválido"),
        about: yup.string().required('Informe a descrição para o produto').min(5, "inválida"),
        price: yup.number().required('Informe o preço do produto'),
        cover_img: yup.mixed().test('fileRequired', 'Imagem de capa é obrigatória', value => {
                return value instanceof File
            }),
        images: yup.mixed().test('filesRequired', 'Selecione imagens para o produto', value => {
                return value && value.length > 0
            }),
        status: yup.string().oneOf(statusVerify, 'Valor inválido').required('Status é obrigatório')
    })

    // Add to DB
    const UploadProduct = async (values) => {
        const data = await InsertOnTable('storeTest_itens', values, ['name'])
        if (data){
            const image_folder = `produtos/${data.name}`
            // cover image
            const data_cover_img = await InsertImageOnStorage('storeTest_Images', image_folder, data.name, values.cover_img)
            // images
            const images_link = []
            for (const img of values.images){
                const link = await InsertImageOnStorage('storeTest_Images', image_folder, img.name, img)
                if (link) images_link.push(link)
            }
            values.cover_img = data_cover_img
            values.images = JSON.stringify(images_link)
            await InsertOnTable('storeTest_itens', values, ['name'])
            // tags
            if (tags) {
                const tags_id = []
                for (const tag of tags){
                    const tag_data = await InsertOnTable('storeTest_tags', {name: tag}, ['name'])
                    tags_id.push(tag_data.id)
                }
                for (const id of tags_id){
                    await InsertOnTable('storeTest_itens_tags', {item_id: data.id, tag_id: id}, ['id'])
                }
            }
        }
    }

    return (
        <Formik
            initialValues={product}
            validationSchema={schemaValidation}
            onSubmit={(values) => {
                values.insertion_date = new Date().toISOString()
                UploadProduct(values)
            }}
        >
        {formik => (
            <Form className={style.formContent}>
                <FormSection label={'Adicionar Produto'}>
                    <ItemForm>
                        <label htmlFor="name">Nome do Produto *</label>
                        <FormInputField id="name" type="text" name="name" placeholder="Item X" />
                        <ErrorMessage name="name" component="p" className={style.errorMessage}/>
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="about">Descrição *</label> 
                        <FormInputField id="about" type="text" as="textarea" rows="5" name="about" placeholder="Descrição do produto" />
                        <ErrorMessage name="about" component="p" className={style.errorMessage}/>
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="price">Preço *</label>
                        <FormInputField id="price" type="number" min="1" name="price" step='.1' placeholder="$" />
                        <ErrorMessage name="price" component="p" className={style.errorMessage}/>
                    </ItemForm>
                    <ItemForm>
                        <FormAddTag getTags={(t) => setTags(t)} toEdit={toEdit} />
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="cover_img">Imagem capa do produto *</label>
                        <FormInputImage
                            name="cover_img"
                            type="file"
                            onChange={(event) => {
                                formik.setFieldValue('cover_img', event.target.files[0])
                            }}
                        />
                        <ErrorMessage name="cover_img" component="p" className={style.errorMessage}/>
                    </ItemForm>
                    <ItemForm >
                        <label htmlFor="images">Imagens do produto</label>
                        <FormInputImage
                            name="images"
                            type="file"
                            multiple="multiple"
                            onChange={(event)=>{
                                formik.setFieldValue('images', Array.from(event.target.files))
                            }}
                        />
                        <ErrorMessage name="images" component="p" className={style.errorMessage}/>
                    </ItemForm>
                    <ItemForm >
                        <label htmlFor="status">Status inicial do produto</label>
                        <Field as="select" name="status" id="status">
                            {statusVerify.map((option, i) => (
                                <option key={`status_op_${i}`} value={option}>{option}</option>
                            ))}
                        </Field>
                        <ErrorMessage name="status" component="p" className={style.errorMessage}/>
                    </ItemForm>
                </FormSection>
                <ButtonToConfirm type="submit" icon={"Adicionar"} />
            </Form>
        )}
        </Formik>
    )
}
