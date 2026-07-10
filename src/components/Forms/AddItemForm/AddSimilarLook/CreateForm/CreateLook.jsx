import { useEffect, useState } from 'react'
import style from './CreateLook.module.css'
import { ConverterParaReal, GetCharOfString } from '../../../../../utils/utils'
import { FormInputField } from '../../../FormInputField'
import { Form, Formik } from 'formik'
import { ButtonToConfirm, ButtonToDelete } from '../../../../Buttons/Buttons'
import { FormInputImage } from '../../../FormInputImage'
import default_img from '../../../../../assets/img/default_img.jpg'
import { LoadIndicator } from '../../../../LoadIndicator/LoadIndicator'
import { ClothesCard } from './ClothesCard'
import { PopUpWindow } from '../../../../Windows/PopUp/PopUpWindow'

export function CreateLook ({ mainItem, MAXSELECTION, allProducts, toEdit, handleAddLook }){

    const [loading, setLoading] = useState(true)
    const [popUpWindow, setPopUpWindow] = useState({
        addClothe: false
    })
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
        setLookObj((prev) => ({ ...prev, img: null }))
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

                    {/* Look Image */}
                    <div className={style.addImageLook} >
                        <div className={style.imgInputBackground} style={{ backgroundImage: `URL(${(lookObj.img && URL.createObjectURL(lookObj.img)) || default_img})` }} >
                            <FormInputImage
                                name="look_img"
                                type="file"
                                onChange={(event) => {
                                    setLookObj((prev) => ({ ...prev, img: event.target.files[0] }))
                                }}
                            />
                        </div>
                        <div className={style.detailsInputImg} >
                            <p>A imagem deve conter todas as peças selecionadas para maior fidelidade ao look sugerido.</p>
                            {/* Remove image */}
                            <span className={style.removeImageBtn}> { lookObj.img &&  <ButtonToDelete lable='Remover foto' onClick={RemoveImage} /> } </span>
                        </div>
                    </div>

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
                                    <FormInputField id='look_description' as='textarea' rows='5' style={{resize: 'none'}} placeholder="Fale brevemente sobre o look..."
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
                        <p className={style.addClothesTitle} >Adicione as peças - Look/Sacolinha</p>
                        <button className={style.addClothesBtn} type='button'
                            onClick={()=>{ setPopUpWindow((prev) => ({...prev, addClothe: true})) }}
                        > + </button>
                        <div className={style.clothesCard} >
                            <ClothesCard clothe={{ title: 'camisa xyz...', img: default_img }} />
                        </div>
                        {/* { ClothesSelection() } */}
                    </div>

                    {/* Buttons */}
                    <div className={style.buttonsContainer} >
                        <ButtonToConfirm onClick={handleSaveLook} type={'button'} icon={'Adicionar'} title={`Salvar look: ${look.title}`} />
                        <ButtonToConfirm type={'button'} icon={'Cancelar'} title={`Cancelar edição`} />
                        <ButtonToConfirm type={'button'} icon={'Apagar'} title={`Remover look: ${look.title}`} />
                    </div>
                
                </>
            }

            {/* Pop Window - Add new clothe to the look */}
            <PopUpWindow
                title={'Selecionar peça para o look'}
                toggle={popUpWindow.addClothe}
                onClose={()=>{ setPopUpWindow((prev) => ({...prev, addClothe: false }) ) }}
                customStyle={style.popUpWindowSelectClothes}
            >
                <div className={style.containerSelectClothesList} >
                    { allProducts && allProducts.map((item, i) => {
                        return (
                            <div className={style.CardOptionClothe} style={{ backgroundImage: `URL(${item.cover_img})` }} >
                                <p className={style.CardOptionClotheText} >{GetCharOfString(item.name, 15)}</p>
                            </div>
                        )
                    }) }
                </div>
            </PopUpWindow>

        </section>
    )
}