import { useEffect, useState } from 'react'
import style from './CreateLook.module.css'
import { ConverterParaReal } from '../../../../../utils/utils'
import { FormInputField } from '../../../FormInputField'
import { Form, Formik } from 'formik'
import { ButtonToConfirm, ButtonToDelete } from '../../../../Buttons/Buttons'
import { FormInputImage } from '../../../FormInputImage'
import default_img from '../../../../../assets/img/default_img.jpg'
import { LoadIndicator } from '../../../../LoadIndicator/LoadIndicator'

export function CreateLook ({ mainItem, MAXSELECTION, allProducts, toEdit, handleAddLook }){

    const [loading, setLoading] = useState(true)
    const [lookToEdit, setLookToEdit] = useState(toEdit || null)
    const [look, setLook] = useState([])
    const [lookObj, setLookObj] = useState({
        look_id: '',
        title: '',
        description: '',
        clothes: new Array(MAXSELECTION).fill().map(()=>({id: 0, qtd: 1})),
        img: null 
    })

    // USE EFFECT
    useEffect(()=>{
        // set off loading
        setTimeout(() => {
            setLoading(false)
        }, 200);
        // check look to edition
        if (toEdit){
            console.log(toEdit)
            setLookObj(toEdit)
        }
    },[])
    useEffect(()=>{
        // auto off loading
        if (loading){
            setTimeout(() => {
                setLoading(false)
            }, 100);
        }
    },[loading])

    const ClothesSelection = () => {
        const elements = []
        for (let i=0; i < MAXSELECTION; i++){
            const checkOptionValue = lookObj.clothes[i].id || 0
            elements.push(
                <div key={`option_clothes_${i}`} className={style.cardSelectClothes} >
                    <div className={style.cardSelectClothesSelection} >
                        <label htmlFor={`select_${i}_op`}>{i + 1}° Opção</label>
                        <select className={style.addClothesSelect} name="product_list_of_recomended" id={`select_${i}_op` } initialValue={checkOptionValue}
                            onChange={(e) => {
                                const item = allProducts.find((item) => { return parseInt(item.id) === parseInt(e.target.value) })
                                if (item){
                                    setLookObj( (prev) => {
                                        console.log(prev)
                                        const clothes = [...prev.clothes]
                                        clothes[i].id = parseInt(item.id)
                                        clothes[i].name = item.name
                                        return { ...prev, clothes }
                                    } )
                                }else {
                                    setLookObj( (prev) => {
                                        const clothes = [...prev.clothes]
                                        clothes[i].id = 0
                                        clothes[i].name = ''
                                        return { ...prev, clothes }
                                    } )
                                }
                            }}
                        >
                            <option value={0}>Selecione uma roupa</option>
                            { allProducts.map((item, i) => {
                                const option = item.id != mainItem.id
                                    && <option value={item.id} key={`op_item_${i}`} selected={checkOptionValue == item.id ? 'selected' : ''} > {item.name} | {item.price && ConverterParaReal(item.price)} </option>
                                    || null
                                return option
                            }) }
                        </select>
                    </div>
                    <div className={style.cardSelectClothesQtd}>
                        <label htmlFor={`select_qtd_${i}_op`}>Qtd</label>
                        <input className={style.cardSelectClothesQtdInput} id={`select_qtd_${i}_op`} type='number' placeholder='0' min={1} max={1}
                            value={lookObj.clothes[i].qtd}
                            onChange={(e) => {
                                setLookObj((prev) => {
                                    const clothes = [...prev.clothes]
                                    clothes[i].qtd = parseInt(e.target.value)
                                    return { ...prev, clothes }
                                })
                            }}
                        />
                    </div>
                </div>
            )
        }
        return elements
    }

    const RemoveImage = () => {
        // local
        setImg(null)
    }

    const handleSaveLook = () => {
        const lookToSave = lookObj
        // Generate a new id
        if (!toEdit){
            lookToSave.look_id = IdGenerate()
        }
        // send look
        handleAddLook(lookToSave)
        // reset values
        setLookObj({
            look_id: '',
            title: '',
            description: '',
            clothes: new Array(MAXSELECTION).fill().map(()=>({id: 0, qtd: 1})),
            img: null 
        })
        setLookToEdit(null)

        setLoading(true)
    }

    const IdGenerate = (lookTitle) => {
        const data = Date.now()
        return `${lookTitle}-${data}`
    }

    return (
        <section className={style.container} >
            { loading
                && <LoadIndicator msg={'carregando looks...'} />
                || <>
                    {/* TEXT */}
                    <div className={style.TextContainer} >
                        <Formik>
                            <section className={style.textArea} >
                                <div className={style.textAreaField}>
                                    <label htmlFor="look_title"> Título para o Look </label>
                                    <FormInputField id='look_title' placeholder="Título do Look"
                                        value={lookObj.title}
                                        onChange={(e)=> {
                                            setLookObj((prev) => ({ ...prev, title: e.target.value}) )
                                        }}
                                    />
                                </div>
                                <div className={style.textAreaField}>
                                    <label htmlFor="look_description"> Descrição do Look </label>
                                    <FormInputField id='look_description' as='textarea' placeholder="Fale brevemente sobre o look..."
                                        value={lookObj.description}
                                        onChange={(e)=> {
                                            setLookObj((prev) => ({ ...prev, description: e.target.value }))
                                        }}
                                    />
                                </div>
                            </section>
                        </Formik>
                    </div>

                    {/* Clothes selections */}
                    <div className={style.addClothesContainer} >
                        { ClothesSelection() }
                    </div>

                    {/* Look Image */}
                    <div className={style.addImageLook} >
                        <label htmlFor="look_img">Imagem do Look *</label>
                        <FormInputImage
                            name="look_img"
                            type="file"
                            onChange={(event) => {
                                setLookObj((prev) => ({ ...prev, img: event.target.files[0] }))
                            }}
                        />
                        <img className={style.selectedImage} src={(lookObj.img && URL.createObjectURL(lookObj.img)) || default_img } alt={`look_img_for_}`} />
                        
                        {/* Remove image */}
                        <span className={style.removeImageBtn}> { lookObj.img &&  <ButtonToDelete lable='Remover foto' onClick={RemoveImage} /> } </span>
                        <p>A imagem deve conter todas as peças selecionadas para maior fidelidade ao look sugerido.</p>
                        
                    </div>

                    {/* Buttons */}
                    <div className={style.buttonsContainer} >
                        <ButtonToConfirm onClick={handleSaveLook} type={'button'} icon={'Adicionar Look'} title={`Salvar look: ${look.title}`} />
                        <ButtonToConfirm type={'button'} icon={'Remover Look'} title={`Remover look: ${look.title}`} />
                    </div>
                
                </>
            }
        </section>
    )
}