import { Formik, ErrorMessage, Form } from "formik"
import style from "./HomePageForm.module.css"
import * as yup from 'yup'
import { ButtonToConfirm } from "../../Buttons/Buttons"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { FormInputField } from "../FormInputField"
import { FormSection } from "../FormSection"
import { ItemForm } from "../ItemForm"
import { DeleteImageOnStorage, InsertImageOnStorage, InsertOnTable, SelectOnTableWhere } from "../../../services/supabase/supabaseActions"
import { Loading } from "../../../assets/Loading"
import { AdminCallEdgeFunctionActions } from "../../../services/supabase/supabaseEdgeFunctionsCall"

export function HomePageForm({user}) {

    const [loading, setLoading] = useState(true)

     const [options, setOptions] = useState({
        main_banner: {
            title: '',
            image: null
        },
        services: {
            service1: 'info... 1',
            service2: 'info... 2',
            service3: 'info... 3',
        },
        Highlights: {
            product1: null,
            product2: null,
        },
        small_banner: {
            title: '',
            image: null
        }
    })
    // Products to select on highlights
    const [productsToSelect, setProductsToSelect] = useState(null)
    // Main banner
    const [currentMainBanner, setCurrentMainBanner] = useState(null)
    const [inputMainBanner, setInputMainBanner] = useState(null)
    // Small Banner
    const [currentSmallBanner, setCurrentSmallBanner] = useState(null)
    const [inputSmallBanner, setInputSmallBanner] = useState(null)

    useEffect(()=>{
        LoadDataFromDB()
        LoadProductsList()
    }, [])
    
    const LoadDataFromDB = async () => {
        try {
            const data = await SelectOnTableWhere('storeTest_site_options', 'home_page', 'config_id', 1, true)
            if (data) {
                const loaded_options = JSON.parse(data.home_page)
                setOptions(loaded_options)
                if (loaded_options.main_banner.image) setCurrentMainBanner(loaded_options.main_banner.image)
                if (loaded_options.small_banner.image) setCurrentSmallBanner(loaded_options.small_banner.image)
                setLoading(false)
            }
        }catch {
            setLoading(false)
        }finally {
            setLoading(false)
        }
    }
    const LoadProductsList = async () => {
        const products = await SelectOnTableWhere('storeTest_itens', 'name, id', '', '', false)
        if (products) setProductsToSelect(products)
    }
    const UploadDataOnDB = async (values) => {
        try {
            setLoading(true)
            // Save images
            // let main_banner_link = null, small_banner_link = null
            // if (inputMainBanner){
            //     main_banner_link = await InsertImageOnStorage('storeTest_Images', 'site/homepage/', 'main_banner', inputMainBanner)
            //     values.main_banner.image = main_banner_link
            // }
            // if (inputSmallBanner){
            //     small_banner_link = await InsertImageOnStorage('storeTest_Images', 'site/homepage/', 'small_banner', inputSmallBanner)
            //     values.small_banner.image = small_banner_link
            // }
            // // save on db
            // await InsertOnTable('storeTest_site_options', {home_page: JSON.stringify(values)}, ['config_id'])
            const res = await AdminCallEdgeFunctionActions('homepagesettings', user.email, values, [inputMainBanner, inputSmallBanner])
            console.log('Homepage call answer: ', res)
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
            DeleteImageOnStorage('storeTest_Images', `site/homepage/${img_name}`)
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
                    UploadDataOnDB(values)
                }}
            >
                <Form className={style.formContent}>
                    {/* Main Banner */}
                    <FormSection label={'Banner Principal'}>
                        <ItemForm>
                            <label htmlFor="main_banner.title">Título para o banner *</label>
                            <FormInputField id="main_banner.title" type="text" name="main_banner.title" placeholder="Título para o banner" />
                            <ErrorMessage name="main_banner.title" component="p" className={style.errorMessage} />
                        </ItemForm>
                        <ItemForm>
                            <label >Imagem do Banner * 'Resolução 1920 x 600' </label>
                            <input type="file" className={style.fieldInput}
                                onChange={(event) => {
                                    const file = event.target.files[0]
                                    if (file) setInputMainBanner(file)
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
                        <p>Selecione dois produtos para destaque na página inícial</p>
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
                    </FormSection>
                    {/* Action with Button */}
                    <FormSection label={'Segundo Banner'}>
                        <ItemForm>
                            <label htmlFor="small_banner.title">Título</label>
                            <FormInputField id="small_banner.title" type="text" name="small_banner.title" placeholder="Título para o banner" />
                            <ErrorMessage name="small_banner.title" component="p" className={style.errorMessage} />
                        </ItemForm>
                        <ItemForm>
                            <label >Imagem do Banner * 'Resolução 728x90' </label>
                            <input type="file" className={style.fieldInput}
                                onChange={(event) => {
                                    const file = event.target.files[0]
                                    if (file) setInputSmallBanner(file)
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
