import { Formik, ErrorMessage, Form } from "formik"
import style from "./HomePageForm.module.css"
import * as yup from 'yup'
import { ButtonToConfirm } from "../../Buttons/Buttons"
import { useEffect, useState } from "react"
import { FormInputField } from "../FormInputField"
import { FormSection } from "../FormSection"
import { ItemForm } from "../ItemForm"
import { DeleteImageOnStorage, SelectOnTableWhere } from "../../../services/supabase/supabaseActions"
import { Loading } from "../../../assets/Loading"
import { AdminCallEdgeFunctionActions } from "../../../services/supabase/supabaseEdgeFunctionsCall"
import { useCachedResource } from "../../../services/reactQuery/useCachedResource"
import { APP_SETTINGS } from "../../../shared/config/AppSettings"

export function HomePageForm({user}) {

    // CACHE CONTROL
    const { data, isLoading, error } = useCachedResource('home_config')

    const [loading, setLoading] = useState(true)
    const [options, setOptions] = useState({
        main_banner: {
            title: '',
            promo_action: '',
            image: null
        },
        services: {
            service1: 'info... 1',
            service2: 'info... 2',
            service3: 'info... 3',
        },
        Highlights: {
            title: '',
            product1: null,
            product2: null,
            product3: null,
        },
        small_banner: {
            title: '',
            promo_action: '',
            image: null
        }
    })
    // Products to select on highlights
    const [productsToSelect, setProductsToSelect] = useState(null)
    // Main banner
    const [currentMainBanner, setCurrentMainBanner] = useState(null)
    const [inputMainBanner, setInputMainBanner] = useState(null)
    const [salesTags, setSalesTags] = useState(null)
    // Small Banner
    const [currentSmallBanner, setCurrentSmallBanner] = useState(null)
    const [inputSmallBanner, setInputSmallBanner] = useState(null)

    useEffect(()=>{
        LoadProductsList()
        LoadSalesTags()
    }, [])
    useEffect(()=>{
        if (!isLoading) {
            setOptions(data.home_page)
            if (data.home_page.main_banner.image) setCurrentMainBanner(data.home_page.main_banner.image)
            if (data.home_page.small_banner.image) setCurrentSmallBanner(data.home_page.small_banner.image)
            setLoading(false)
        }
    },[isLoading])

    const LoadProductsList = async () => {
        const products = await SelectOnTableWhere('storeTest_itens', 'name, id', '', '', false)
        if (products) setProductsToSelect(products)
    }
    // Load Sides filters - Promos
    const LoadSalesTags = async () => {
        const data = await SelectOnTableWhere('storetest_sales_tags', '*', '', '', false)
        if (data) setSalesTags(data)
    }
    const UploadDataOnDB = async (values) => {
        try {
            console.log('Saving: ', values)
            setLoading(true)
            // Save images
            let images = []
            if (inputMainBanner) images.push(inputMainBanner)
            if (inputSmallBanner) images.push(inputSmallBanner)

            const res = await AdminCallEdgeFunctionActions('homepagesettings', user.email, values, images)
            console.log(res)

        }catch (error) {
            console.log(`Erro: ${error.message}`)
            setLoading(false)
        }finally {
            setLoading(false)
        }
    }
    const DeleteImageFromDB = async (img_name) => {
        try {
            setLoading(true)
            DeleteImageOnStorage(APP_SETTINGS.storage.imagesBucket, `site/homepage/${img_name}`)
            LoadDataFromDB()
        }catch (error) {
            console.log(`Erro: ${error.message}`)
            setLoading(false)
        }finally {
            setLoading(false)
        }
    }

    return (
        <>{!loading &&
            <Formik
                initialValues={options}
                onSubmit={async (values) => {
                    values.Highlights.product1 = options.Highlights.product1
                    values.Highlights.product2 = options.Highlights.product2
                    values.Highlights.product3 = options.Highlights.product3
                    values.main_banner.promo_action = options.main_banner.promo_action
                    values.small_banner.promo_action = options.small_banner.promo_action
                    UploadDataOnDB(values)
                }}
            >
                <Form className={style.formContent}>
                    {/* Main Banner */}
                    <FormSection label={'Banner Principal'}>
                        <ItemForm>
                            <label htmlFor="main_banner.title">Título para o banner *</label>
                            <FormInputField id="main_banner.title" type="text" as="textarea" name="main_banner.title" placeholder="Título para o banner" />
                            <ErrorMessage name="main_banner.title" component="p" className={style.errorMessage} />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="main_banner.promo_action">Escolha a tag para a promoção, o botão irá exibir produtos atrelados. </label>
                            <select name="main_banner.promo_action" id="main_banner.promo_action"
                                value={options.main_banner.promo_action}
                                onChange={ (e) => { setOptions({ ...options, main_banner: {...options.main_banner, promo_action: e.target.value} }) } }
                            >
                                {salesTags && salesTags.map((tag, i) => {
                                    return <option key={`op_sales_tags_${i}`} value={tag.tag_name}> {tag.tag_name}</option>
                                })}
                            </select>
                        </ItemForm>
                        <ItemForm>
                            <label >Imagem do Banner * 'Resolução 1920 x 600' </label>
                            <input type="file" className={style.fieldInput}
                                onChange={(event) => {
                                    const file = event.target.files[0]
                                    if (file) {
                                        const newFile = new File([file], `file_main_banner`, {type: file.type})
                                        setInputMainBanner(newFile)
                                    }
                                }}
                            />
                            <ItemForm>
                                {inputMainBanner && <>
                                    <div className={style.imagesPreview}>
                                        <p>Imagem selecionada para o Banner</p>
                                        <div className={style.imagePreviewContent}>
                                            <img className={style.imgPreview} src={URL.createObjectURL(inputMainBanner)} alt={`input_main_banner_preview`} />
                                        </div>
                                    </div>
                                </>}
                            </ItemForm>
                            <ItemForm>
                                {currentMainBanner && <>
                                    <div className={style.imagesPreview}>
                                        <p>Banner atual</p>
                                        <div className={style.imagePreviewContent}>
                                            <img className={style.imgPreview} src={currentMainBanner} alt={`main_banner_preview`} />
                                            <button className={style.deleteImgBtn} type="button" onClick={()=>{ DeleteImageFromDB('main_banner') }} >Apagar</button>
                                        </div>
                                    </div>
                                </>}
                            </ItemForm>
                        </ItemForm>
                    </FormSection>
                    {/* Informations Warnings */}
                    <FormSection label={'Informações e Avisos'} >
                        <ItemForm>
                            <label htmlFor="services.service1">1° Informação</label>
                            <FormInputField id="services.service1" type="text" name="services.service1" placeholder="Frete gratis acima de R$200" />
                            <ErrorMessage name="services.service1" component="p" className={style.errorMessage} />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="services.service2">2° Informação</label>
                            <FormInputField id="services.service2" type="text" name="services.service2" placeholder="Parcele em até 6x" />
                            <ErrorMessage name="services.service2" component="p" className={style.errorMessage} />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="services.service3">3° Informação</label>
                            <FormInputField id="services.service3" type="text" name="services.service3" placeholder="Troca fácil" />
                            <ErrorMessage name="services.service3" component="p" className={style.errorMessage} />
                        </ItemForm>
                    </FormSection>
                    {/* Highlights Products */}
                    <FormSection label={'Produtos em Destaque'}>
                        <p>Selecione três produtos para destaque na página inícial</p>
                        <ItemForm>
                            <label htmlFor="Highlights.title">Título para os produtos</label>
                            <FormInputField id="Highlights.title" type="text" name="Highlights.title" placeholder="Título para o Produtos" />
                            <ErrorMessage name="Highlights.title" component="p" className={style.errorMessage} />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="Highlights.product1">Selecionar produto 1</label>
                            <select name="Highlights.product1" id="Highlights.product1"
                                value={options.Highlights.product1}
                                onChange={ (e) => { setOptions({ ...options, Highlights: {...options.Highlights, product1: e.target.value} }) } }
                            >
                                {productsToSelect && productsToSelect.map((p, i) => {
                                    return <option key={`op_highligt_${i}_p1`} value={p.id} >{p.name}</option>
                                })}
                            </select>
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="Highlights.product2">Selecionar produto 2</label>
                            <select name="Highlights.product2" id="Highlights.product2"
                                value={options.Highlights.product2}
                                onChange={ (e) => { setOptions({ ...options, Highlights: {...options.Highlights, product2: e.target.value} }) } }
                            >
                                {productsToSelect && productsToSelect.map((p, i) => {
                                    return <option key={`op_highligt_${i}_p2`} value={p.id} >{p.name}</option>
                                })}
                            </select>
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="Highlights.product3">Selecionar produto 3</label>
                            <select name="Highlights.product3" id="Highlights.product3"
                                value={options.Highlights.product3}
                                onChange={ (e) => { setOptions({ ...options, Highlights: {...options.Highlights, product3: e.target.value} }) } }
                            >
                                {productsToSelect && productsToSelect.map((p, i) => {
                                    return <option key={`op_highligt_${i}_p3`} value={p.id} >{p.name}</option>
                                })}
                            </select>
                        </ItemForm>
                    </FormSection>
                    {/* Small Banner - segund banner */}
                    <FormSection label={'Segundo Banner'}>
                        <ItemForm>
                            <label htmlFor="small_banner.title">Título</label>
                            <FormInputField id="small_banner.title" type="text" name="small_banner.title" placeholder="Título para o banner" />
                            <ErrorMessage name="small_banner.title" component="p" className={style.errorMessage} />
                        </ItemForm>
                        <ItemForm>
                            <label htmlFor="small_banner.promo_action">Escolha a tag para a promoção, o botão irá exibir produtos atrelados. </label>
                            <select name="small_banner.promo_action" id="small_banner.promo_action"
                                value={options.small_banner.promo_action}
                                onChange={ (e) => { setOptions({ ...options, small_banner: {...options.small_banner, promo_action: e.target.value} }) } }
                            >
                                {salesTags && salesTags.map((tag, i) => {
                                    return <option key={`small_banner_op_sales_tags_${i}`} value={tag.tag_name}> {tag.tag_name}</option>
                                })}
                            </select>
                        </ItemForm>
                        <ItemForm>
                            <label >Imagem do Banner * 'Resolução 728x90' </label>
                            <input type="file" className={style.fieldInput}
                                onChange={(event) => {
                                    const file = event.target.files[0]
                                    if (file) {
                                        const newFile = new File([file], `file_small_banner`, {type: file.type})
                                        setInputSmallBanner(newFile)
                                    }
                                }}
                            />
                            <ItemForm>
                                {inputSmallBanner && <>
                                    <div className={style.imagesPreview}>
                                        <p>Imagem selecionada para o Banner</p>
                                        <div className={style.imagePreviewContent}>
                                            <img className={style.imgPreview} src={URL.createObjectURL(inputSmallBanner)} alt={`input_main_banner_preview`} />
                                        </div>
                                    </div>
                                </>}
                            </ItemForm>
                            <ItemForm>
                                {currentSmallBanner && <>
                                    <div className={style.imagesPreview}>
                                        <p>Banner atual</p>
                                        <div className={style.imagePreviewContent}>
                                            <img className={style.imgPreview} src={currentSmallBanner} alt={`main_banner_preview`} />
                                            <button className={style.deleteImgBtn} type="button" onClick={()=>{ DeleteImageFromDB('small_banner') }} >Apagar</button>
                                        </div>
                                    </div>
                                </>}
                            </ItemForm>
                        </ItemForm>
                    </FormSection>
                    <ButtonToConfirm type="submit" icon="Atualizar Dados" />
                </Form>
            </Formik>
        ||
            <Loading />
        }</>
    )
}
