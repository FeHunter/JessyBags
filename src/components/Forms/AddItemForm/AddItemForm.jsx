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
import { DeleteImageOnStorage } from "../../../services/supabase/supabaseActions"
import { FormAddTag } from "./AddTags/FormAddTag"
import { AttributesForm } from "../AttributesForm/AttributesForm"
import { LoadIndicator } from "../../LoadIndicator/LoadIndicator"
import { GetProductImages, GetUser } from "../../../services/supabase/supabaseSiteAction"
import { supabase, supabaseUrl } from "../../../services/supabase/supabaseClient"
import { FormAddSimilarLook } from "./AddSimilarLook/FormAddSimilarLook"
import { APP_SETTINGS } from "../../../shared/config/AppSettings"
import default_img from '../../../assets/img/default_img.jpg'
import { FormCreateLookSugestion } from "./AddSimilarLook/FormCreateLookSugestion"

export function AddItemForm ({toEdit, allProducts, setReload}){

    const { data: user } = GetUser()

    const [saving, setSaving] = useState(false)
    const [savingStatus, setSavingStatus] = useState('')
    const product = (toEdit ||
    {
        name: "",
        about: "",
        price: 0,
        cover_img: "",
        segund_img: "",
        images: [],
        stock: 1,
        shipping_height: 2,
        shipping_width: 11,
        shipping_length: 16,
        shipping_weight: 0.1,
        shipping_isFragile: false,
        status: 'disponivel',
    })
    // images
    const [inputCoverImg, setInputCoverImg] = useState(null)
    const [inputImages, setInputImages] = useState(null)
    const [inputSegundImg, setInputSegundImg] = useState(null)
    const [coverImg, setCoverImg] = useState(null)
    const [images, setImages] = useState(null)
    const [segundImg, setSegundImg] = useState(null)
    // tags
    const [tags, setTags] = useState(null)
    const [sales_tags, setSales_tags] = useState(null)
    // Attributes
    const [attributes, setAttributes] = useState(null)
    // Similar To Look
    const [looks, setLooks] = useState(toEdit?.similar_to_look || [])
    const [looksImagesToRemove, setLooksImagesToRemove] = useState([]) // arrays with images to delete from storage
    // Validation
    const statusVerify = ['disponivel', 'sem estoque'] // Just like on the DB on supabase verify with constraint
    let schemaValidation = yup.object().shape({
        name: yup.string().required('Informe o nome do produto').min(4, "inválido"),
        about: yup.string().required('Informe a descrição para o produto').min(5, "inválida"),
        price: yup.number().required('Informe o preço do produto'),
        // cover_img: yup.mixed().test('fileRequired', 'Imagem de capa é obrigatória', value => {
        //         return value instanceof File
        //     }),
        // images: yup.mixed().test('filesRequired', 'Selecione imagens para o produto', value => {
        //         return value && value.length > 0
        //     }),
        status: yup.string().oneOf(statusVerify, 'Valor inválido').required('Status é obrigatório'),
        stock: yup.number().min(0, 'Valor inválido').nullable(),
    })

    useEffect(()=>{
        if (toEdit) {
            GetImages()
            setLooks(toEdit?.similar_to_look)
        }
    },[toEdit])


    const GetImages = async () => {
        const images = await GetProductImages(APP_SETTINGS.storage.imagesBucket, `produtos/${toEdit.id}/`)
        if (images.cover_img) setCoverImg(images.cover_img)
        if (images.segund_image) setSegundImg(images.segund_image)
        if (images.images) setImages(images.images)
    }
    const UploadProduct = async (values) => {
        // Add to DB
        if (!values || !tags || !attributes) {
            toast("Preencha todos os campos para seguir com o cadastro.")
            return
        }
        setSaving(true)
        try {

            const { data: { session } } = await supabase.auth.getSession()
            if (!session) {
                toast('Usuário não autenticado')
                return
            }

            const formData = new FormData()
            // cover image
            inputCoverImg && formData.append('cover_img', inputCoverImg)
            // Segund image
            inputSegundImg && formData.append('segund_img', inputSegundImg)
            // images
            inputImages && inputImages.forEach((img) => {
                formData.append('images', img)
            })
            // Looks images
            if (looks.length >= 1) {
                let upt_looks = []
                // add image to formData and remove form obj
                for (const look of looks) {
                    formData.append(`${look.look_id}`, look.img)
                    if (look.img instanceof File) {
                        delete look.img
                    }
                    upt_looks.push(look)
                }
                formData.append('looks', JSON.stringify(upt_looks))
                // // add looks obj to formData
            }

            // form values
            formData.append('data', JSON.stringify({
                values,
                tags,
                sales_tags,
                attributes
            }))

            // Adicione isso temporariamente antes do fetch
            // for (const [key, value] of formData.entries()) {
            //     console.log(key, value)
            // }

            const res = await fetch(`${supabaseUrl}/functions/v1/createProduct`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${session.access_token}`
                },
                body: formData
            })

            if (res.ok) {
                await DeleteLooksImage()
                toast('Salvo com sucesso!')
            } else {
                const err = await res.json()
                console.log(err)
                toast(`Erro: ${err?.message ?? 'Tente novamente'}`)
            }

            // Set Reload to father component reload itens
            setReload?.(true)

        }catch (error){
            console.log(error.message)
            setSaving(false)
            toast(`Algo deu errado, tente novamente.`)
        }finally {
            setSaving(false)
            setSavingStatus('')
        }
    }
    const DeleteImage = async (index) => {
        // Delete images from DB
        setSaving(true)
        const img_name = `image_${index}`
        try {
            DeleteImageOnStorage(APP_SETTINGS.storage.imagesBucket, `produtos/${toEdit.id}/${img_name}`)
        }catch {
            setSaving(false)
        }finally {
            setSaving(false)
            GetImages()
        }
    }
    async function DeleteLooksImage () {
        // Use the look_id that is the image file name on storage and delete the image
        if (looksImagesToRemove.length > 0){
            setSaving(true)
            for (const item of looksImagesToRemove){
                const file = `produtos/${toEdit.id}/looksImages_${item.look_id}`
                try {
                    // DeleteImageOnStorage(APP_SETTINGS.storage.imagesBucket, file)
                    const res = await supabase.storage.from(APP_SETTINGS.storage.imagesBucket).remove(file)
                }catch {
                    setSaving(false)
                    toast("Erro deletar imagem do look")
                    console.log('Error to delete: ', file)
                }finally {
                    setSaving(false)
                }
            }
        }
    }
    function ConvertShippingValeus (shipping_length, shipping_width, shipping_height, shipping_weight ) {
        let length = parseFloat(`${shipping_length}`.replace(',', '.'))
        let width = parseFloat(`${shipping_width}`.replace(',', '.'))
        let height = parseFloat(`${shipping_height}`.replace(',', '.'))
        let weight = parseFloat(`${shipping_weight}`.replace(',', '.'))

        // Min values
        length = Math.max(length, 16)
        width = Math.max(width, 11)
        height = Math.max(height, 2)
        weight = Math.max(weight, 0.1)

        return { length, width, height,  weight }
    }

    return (<>{ !saving &&
        <Formik
            initialValues={product}
            validationSchema={schemaValidation}
            enableReinitialize={true}
            onSubmit={(values) => {
                values.insertion_date = new Date().toISOString()
                // Validate shipping values
                const shipping_values = ConvertShippingValeus (values.shipping_length, values.shipping_weight, values.shipping_height, values.shipping_weight)
                values.shipping_length = shipping_values.length
                values.shipping_width = shipping_values.width
                values.shipping_height = shipping_values.height
                values.shipping_weight = shipping_values.weight
                // Similar to look
                values.similar_to_look = looks

                UploadProduct(values)
            }}
        >
        {formik => (
            <Form className={style.formContent}>
                <div style={{ width: '100%' }} >
                    {/* Name */}
                    <ItemForm>
                        <label htmlFor="name">Nome do Produto *</label>
                        <FormInputField id="name" type="text" name="name" placeholder="Item X" />
                        <ErrorMessage name="name" component="p" className={style.errorMessage}/>
                    </ItemForm>
                    {/* Description */}
                    <ItemForm>
                        <label htmlFor="about">Descrição *</label> 
                        <FormInputField id="about" type="text" as="textarea" rows="15" name="about" placeholder="Descrição do produto" />
                        <ErrorMessage name="about" component="p" className={style.errorMessage}/>
                    </ItemForm>
                    {/* Price */}
                    <ItemForm>
                        <label htmlFor="price">Preço *</label>
                        <FormInputField id="price" type="number" min="1" name="price" step='.1' placeholder="$" />
                        <ErrorMessage name="price" component="p" className={style.errorMessage}/>
                    </ItemForm>
                    {/* Stock amount */}
                    <ItemForm >
                        <label htmlFor="stock">Quantidade em Estoque</label>
                        <FormInputField id="stock" type="number" name="stock" min="1" placeholder="1..." />
                        <ErrorMessage name="stock" component="p" className={style.errorMessage}/>
                    </ItemForm>
                    {/* Attibutes of the ITEM */}
                    <AttributesForm getAttributes={(values)=>{ setAttributes(values) }} item_id={toEdit && toEdit.id || null} />
                    {/* Tags */}
                    <FormAddTag getTags={(t) => setTags(t)} toEdit={toEdit} />
                    {/* Sales Tags */}
                    <FormAddTag getTags={(t) => setSales_tags(t)} toEdit={toEdit} salesTag={true} />
                    {/* Images */}
                    <FormSection label="Imagens do Produto" startHidden={true} >
                        {/* Cover Image */}
                        <ItemForm>
                            <div className={style.imageSelector} >
                                <div className={style.imageSelectorInput} >
                                    <label htmlFor="cover_img">Imagem capa do produto *</label>
                                    <FormInputImage
                                        name="cover_img"
                                        type="file"
                                        onChange={(event) => {
                                            setInputCoverImg(event.target.files[0])
                                        }}
                                    />
                                </div>
                                <div className={style.imageSelectorInputImage} >
                                    <p>Nova imagem de capa</p>
                                    <div className={style.imagesPreview}>
                                        <div className={style.imagePreviewContent}>
                                            <img className={style.imgPreview} alt={`new_img_cover_preview`}
                                                src={ inputCoverImg  ? URL.createObjectURL(inputCoverImg) : default_img}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className={style.imageSelectorSavedImage} >
                                    {coverImg && <>
                                        <p>Imagem de capa atual</p>
                                        <div className={style.imagesPreview}>
                                            <div className={style.imagePreviewContent}>
                                                <img className={style.imgPreview} src={coverImg} alt={`img_cover_${toEdit.name}_preview`} />
                                            </div>
                                            <ButtonToConfirm title='Deletar foto de capa' icon={'Remover'} type='button' onClick={()=>{ DeleteImage(i) }} />
                                        </div>
                                    </>}
                                </div>
                                <ErrorMessage name="cover_img" component="p" className={style.errorMessage}/>
                            </div>
                        </ItemForm>
                        {/* Cover Image */}
                        <ItemForm>
                            <div className={style.imageSelector} >
                                <div className={style.imageSelectorInput} >
                                    <label htmlFor="segund_img">Segunda Imagem em destaque para o cartão *</label>
                                    <FormInputImage
                                        name="segund_img"
                                        type="file"
                                        onChange={(event) => {
                                            setInputSegundImg(event.target.files[0])
                                        }}
                                    />
                                </div>
                                <div className={style.imageSelectorInputImage} >
                                    <p>Segunda imagem selecionada</p>
                                    <div className={style.imagesPreview}>
                                        <div className={style.imagePreviewContent}>
                                            <img className={style.imgPreview} alt={`new_segund_img_preview`}
                                                src={ inputSegundImg ? URL.createObjectURL(inputSegundImg) : default_img }
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className={style.imageSelectorSavedImage} >
                                {segundImg && <>
                                    <p>Segunda imagem atual</p>
                                    <div className={style.imagesPreview}>
                                        <div className={style.imagePreviewContent}>
                                            <img className={style.imgPreview} src={segundImg} alt={`segund_img${toEdit.name}_preview`} />
                                        </div>
                                        <ButtonToConfirm title='Deletar segunda imagem' icon={'Remover'} type='button' onClick={()=>{ DeleteImage(i) }} />
                                    </div>
                                </>}
                                </div>
                                <ErrorMessage name="segund_img" component="p" className={style.errorMessage}/>
                            </div>
                        </ItemForm>
                        {/* Images */}
                        <ItemForm >
                            <label htmlFor="images">Imagens do produto</label>
                            <FormInputImage
                                name="images"
                                type="file"
                                multiple="multiple"
                                onChange={(event)=>{
                                    setInputImages(Array.from(event.target.files));
                                }}
                            />
                            {inputImages && <>
                                <p>Novas Imanges</p>
                                <div className={style.imagesPreview}>
                                    {inputImages.map((img, i) => {
                                        return (
                                            <div className={style.imagePreviewContent}>
                                                <img className={style.imgPreview} key={`img_${i}_preview`} src={URL.createObjectURL(img)} alt={`preview_selected`} />
                                            </div>
                                        )
                                    })}
                                </div>
                            </>}
                            {images && <>
                                <p>Images salvas</p>
                                <div className={style.imagesPreview}>
                                    {images.map((img, i) => {
                                        return (<div className={style.imagePreviewContent}>
                                            <img className={style.imgPreview} key={`img_${i}_preview`} src={img} alt={`image_saved_${img}`} />
                                            <ButtonToConfirm title={`Deletar: image_${i+1}`} icon={'Remover'} type='button' onClick={()=>{ DeleteImage(i) }} />
                                        </div>)
                                    })}
                                </div>
                            </>}
                            <ErrorMessage name="images" component="p" className={style.errorMessage}/>
                        </ItemForm>
                    </FormSection>
                    {/* Shipping Infos */}
                    <FormSection label="Informações para o Envio" startHidden={true} >
                        <ItemForm>
                            <p>Informações do produto para o envio</p>
                            {/* Informações para o envio, frete. */}

                            <label htmlFor="shipping_height">Altura (em centímetros) - 2cm</label> 
                            <FormInputField id="shipping_height" type="number" min='0' step="0.01" name="shipping_height" placeholder="Altura do produto (em cm) - 2cm"/>
                            <ErrorMessage name="shipping_height" component="p" className={style.errorMessage}/>

                            <label htmlFor="shipping_width">Largura (em centímetros) - 11cm</label> 
                            <FormInputField id="shipping_width" type="number" min='0' step="0.01" name="shipping_width" placeholder="Largura do produto (em cm) - 11cm" />
                            <ErrorMessage name="shipping_width" component="p" className={style.errorMessage}/>

                            <label htmlFor="shipping_length">Comprimento (em centímetros) - 16cm </label> 
                            <FormInputField id="shipping_length" type="number" min='0' step="0.01" name="shipping_length" placeholder="Comprimento do produto (em cm) - 16cm" />
                            <ErrorMessage name="shipping_length" component="p" className={style.errorMessage}/>

                            <label htmlFor="shipping_weight">Peso (em kg) - 0.1 (100g) </label> 
                            <FormInputField id="shipping_weight" type="number" min='0' step="0.01" name="shipping_weight" placeholder="Peso do produto (em kg) - 0.1 (100g)" />
                            <ErrorMessage name="shipping_weight" component="p" className={style.errorMessage}/>

                            <label htmlFor="shipping_isFragile">Produto frágil?</label>
                            <Field as="select" name="shipping_isFragile" id="shipping_isFragile">
                                <option value={false}>Não</option>
                                <option value={true}>Sim</option>
                            </Field>

                        </ItemForm>
                        {/* Status */}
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
                    {/* Recomended products */}
                    <FormSection label="Produtos recomendados" startHidden={true} >
                        <FormCreateLookSugestion
                            user={user}
                            currentLooks={looks}
                            mainItem={toEdit}
                            allProducts={allProducts}
                            handleLooks={(looks)=>{ setLooks(looks) }}
                            handleToRemove={(toRemove) =>{ setLooksImagesToRemove(toRemove) }}
                        />
                    </FormSection>
                </div>
                <ButtonToConfirm type="submit" icon={ toEdit && "Atualizar" || "Adicionar"} />
            </Form>
        )}
        </Formik>
        ||
        <LoadIndicator msg={savingStatus} />
    }</>)
}
