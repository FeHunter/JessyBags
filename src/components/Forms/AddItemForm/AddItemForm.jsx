import style from "./AddItemForm.module.css";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as yup from "yup";
import { ButtonToConfirm } from "../../Buttons/Buttons";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ItemForm } from "../ItemForm";
import { FormSection } from "../FormSection";
import { FormInputField } from "../FormInputField";

export function AddItemForm (){

    const product = {
        name : "",
        about : "",
        price : "",
        status : "disponivel",
        cover_img : "",
        images: [],
        insertion_date : null,
    }

    // Images
    const [coverImage, setCoverImage] = useState(null)
    const [images, setImages] = useState(null)

    // Validation
    let schemaValidation = yup.object().shape({
        name: yup.string().required().min(4, "Invalid"),
        description: yup.string().required().min(5, "Invalid"),
        price: yup.number().required(),
    })
    // status type
    const statusVerify = ['disponivel', 'esgotado', 'sem estoque'] // Just like on the DB on supabase verify with constraint

    return (
        <Formik
            initialValues={product}
            validationSchema={schemaValidation}
            onSubmit={(values)=>{
                values.insertion_date = Date.now()
                console.log(values)
            }}
        >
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
                        <FormInputField id="price" type="number" min="1" name="price" placeholder="$" />
                        <ErrorMessage name="price" component="p" className={style.errorMessage}/>
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="type">Tags do Produto</label>
                    </ItemForm>
                    <ItemForm>
                        <label htmlFor="imgCoverFile">Imagem capa do produto *</label>
                        {/* <input
                            name="imgCoverFile" type="file" className={style.fieldInput}
                            onChange={(event) => {
                                // Acessar o arquivo selecionado
                                const file = event.target.files[0];
                                if (file) {
                                    setProductCover(file);
                                }
                            }}
                        /> */}
                        <ErrorMessage name="imgCoverFile" component="p" className={style.errorMessage}/>
                    </ItemForm>
                    <ItemForm >
                        <label htmlFor="images">Imagens do produto</label>
                        {/* <input
                            name="images" type="file" className={style.fieldInput} multiple="multiple"
                            onChange={(event)=>{
                                setProductImages(Array.from(event.target.files))
                            }}
                        /> */}
                    </ItemForm>
                </FormSection>
                <ButtonToConfirm type="submit" icon={"Adicionar"} />
            </Form>
        </Formik>
    );
}