import { useEffect, useState } from 'react'
import style from './CreateLook.module.css'
import { ConverterParaReal, GetCharOfString } from '../../../../../utils/utils'
import { FormInputField } from '../../../FormInputField'
import { FastField, Form, Formik } from 'formik'
import { ButtonToConfirm, ButtonToDelete } from '../../../../Buttons/Buttons'
import { FormInputImage } from '../../../FormInputImage'
import default_img from '../../../../../assets/img/default_img.jpg'
import { LoadIndicator } from '../../../../LoadIndicator/LoadIndicator'
import { ClothesCard } from './ClothesCard'
import { PopUpWindow } from '../../../../Windows/PopUp/PopUpWindow'
import { toast } from 'react-toastify'
import { bool } from 'yup'

export function CreateLook ({ mainItem, MAXSELECTION, allProducts, toEdit, handleAddLook, handleRemoveLook, handleCancelEditon }){

    const [loading, setLoading] = useState(true)
    const [popUpWindow, setPopUpWindow] = useState({
        addClothe: false
    })
    const [lookToEdit, setLookToEdit] = useState(toEdit || null)
    const [look, setLook] = useState([])
    const LOOKOBJ = {
        look_id: '',
        title: '',
        description: '',
        clothes: [],
        // clothes: new Array(MAXSELECTION).fill().map(()=>({id: 0, qtd: 1})),
        img: null 
    }
    const [lookObj, setLookObj] = useState(LOOKOBJ)

    // local search for products/clothes
    const [inputSearch, setInputSearch] = useState('')
    const [productList, setProductList] = useState(allProducts)


    // USE EFFECT
    useEffect(()=>{
        // set off loading
        setTimeout(() => {
            setLoading(false)
        }, 200);
        
    },[])
    useEffect(()=>{
        // check look to edition
        if (toEdit){
            setLookObj(toEdit)
        }else {
            setLookObj(LOOKOBJ)
        }
    },[toEdit])
    useEffect(()=>{
        // auto off loading
        if (loading){
            setTimeout(() => {
                setLoading(false)
            }, 100);
        }
    },[loading])
    useEffect(()=>{
        // Search for products
        if (allProducts && inputSearch.length > 0){
            const filtered = allProducts.filter(item => item.name.toLocaleUpperCase().includes(inputSearch.toLocaleUpperCase()))
            setProductList(filtered)
        }
        if (inputSearch.length <= 0){
            setProductList(allProducts)
        }
    },[inputSearch])

    const AddClotheToLook = (item) => {
        if (lookObj.clothes.length < MAXSELECTION) {
            // check if item is already added on list
            const check_item = isAlreadyAdded(item)
            if (check_item){
                toast('Item já adicionado ao look')
                return
            }
            // default obj to add on the array { id: number, name: string, cover_img: string }
            let upt_clothes = lookObj.clothes
            upt_clothes.push({ id: item.id, name: item.name, cover_img: item.cover_img })
            setLookObj((prev) => ({...prev, clothes: upt_clothes}))
            setLoading(true)
            setPopUpWindow((prev) => ({...prev, addClothe: false }) )
            toast(`${GetCharOfString(item.name, 5)} adicionado ao Look!`)
            return
        }
        toast('Quantidade de peças excedida!')
        setPopUpWindow((prev) => ({...prev, addClothe: false }) )
    }
    const RemoveClotheFromLook = (item) => {
        const index = lookObj.clothes.findIndex((list_item) => list_item.id == item.id)
        let upt_clothes = lookObj.clothes
        upt_clothes.splice(index, 1)
        setLookObj((prev) => ({...prev, clothes: upt_clothes}))
        toast(`${GetCharOfString(item.name, 5)} foi removido.`)
        setLoading(true)
    }

    const isAlreadyAdded = (item) => {
        if (lookObj.clothes.find((list_item) => { return list_item.id == item.id })){
            return true
        }
        return false
    }

    const RemoveImage = () => {
        // local
        setLookObj((prev) => ({ ...prev, img: null }))
    }

    const handleSaveLook = () => {
        const lookToSave = lookObj
        // Generate a new id
        if (!toEdit){
            lookToSave.look_id = IdGenerate(lookToSave.title)
        }
        // validate data
        if (validateBeforeAddLook(lookToSave)) return
        // add look to list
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

    const handleToRemoveLook = () => {
        if (lookObj.look_id) {
            handleRemoveLook(lookObj)
        }
    }

    const validateBeforeAddLook = (look) => {
        let msg = ''
        if (!look.title) msg = `Defina um título para o look!`
        if (!look.img) msg = `Adicione uma imagem para o look.`
        if (look.clothes.length < 1) msg = `Adicione ao menos uma peça.`
        if (msg) toast(msg)
        return msg ? true : false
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
                        <div className={style.imgInputBackground} style={{
                            backgroundImage: `url(${
                                lookObj.img instanceof File
                                    ? URL.createObjectURL(lookObj.img)
                                    : typeof lookObj.img === 'string'
                                        ? lookObj.img
                                        : default_img
                            })`
                        }} >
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
                        >
                            <i class="fa-solid fa-circle-plus"></i>
                        </button>
                        <div className={style.clothesCard} >
                            { lookObj.clothes.map((item, i) => {
                                if (item.id !== 0) {
                                    return <ClothesCard key={`card_clothes_${i}`} clothe={item} onRemove={()=>{ RemoveClotheFromLook(item) }} />
                                }
                            })}
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className={style.buttonsContainer} >
                        <ButtonToConfirm onClick={handleSaveLook} type={'button'} icon={lookObj.look_id ? 'Atualizar' : 'Adicionar'} title={`Salvar look: ${look.title}`} />
                        { lookToEdit &&
                            <ButtonToConfirm onClick={handleCancelEditon} type={'button'} icon={'Cancelar'} title={`Cancelar edição`} />
                        }
                        { lookObj.look_id &&  
                            <ButtonToConfirm onClick={handleToRemoveLook} type={'button'} icon={'Apagar'} title={`Remover look: ${look.title}`} />
                        }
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
                <div className={style.popUpWindowSelectContainer} >
                    <div className={style.popUpWindowSelectHeader} >
                        <input className={style.popUpWindowSelectHeaderInputSearch}
                            type="text" name="searchClotheOnSelectionList" placeholder='Busca...'
                            value={inputSearch}
                            onChange={(e)=>{ setInputSearch(e.target.value) }}
                        />
                    </div>
                    <div className={style.popUpWindowSelectBody} >
                        { productList && productList.map((item, i) => {
                            // check stock
                            if (item.stock < 1) return
                            let style_avaliable_status = {}
                            if (isAlreadyAdded(item)) {
                                style_avaliable_status = {opacity: '.3',}
                            }
                            return (
                                <div key={`card_to_select_clothes_${i}`} className={style.CardOptionClothe}
                                    style={{ ...style_avaliable_status, backgroundImage: `URL(${item.cover_img})` }}
                                    onClick={()=>{ AddClotheToLook(item) }}
                                >
                                    <p className={style.CardOptionClotheText} >{GetCharOfString(item.name, 15)}</p>
                                </div>
                            )
                        }) }
                    </div>
                </div>
            </PopUpWindow>

        </section>
    )
}