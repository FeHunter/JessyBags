import { useEffect, useState } from 'react'
import style from './FormAddSimilarLook.module.css'
import { toast } from 'react-toastify'
import { FormInputImage } from '../../FormInputImage'

export function FormAddSimilarLook ({ currentItem, currentLookImg, allProducts, getSelections, getLookImage }) {

    const MAXSELECTION = 4
    const [similarLook, setSimilarLook] = useState( currentItem.similar_to_look || [])
    const [lookImg, setLookImg] = useState(null)

    useEffect(()=>{
        SetAllSelections()
    },[similarLook, lookImg])

    function SetAllSelections () {
        getSelections(similarLook)
        getLookImage(lookImg)
    }

    function AddSimilarProduct (e) {
        if (similarLook.length >= 4){
            toast('Limite alcançado, remova alguma peça para adicionar uma nova.')
            return
        }
        
        let upt = [...similarLook]
        const id = e.target.value
        const product = allProducts.find((item) => item.id == id)

        if (upt.find((item) => item.id === product.id)){
            toast('Produto já adicionado')
            return
        }

        upt.push({
            name: product.name,
            id: product.id,
            price: product.price,
            cover_img: product.cover_img,
            actived: true
        })
        setSimilarLook(upt)
    }

    function RemoveProduct (index) {
        let upt = [...similarLook]
        upt.splice(index, 1)
        setSimilarLook(upt)
    }

    return (
        <section className={style.container} >
            <p>Adicione até três produtos similares que combinam com esta peça para montar um look.</p>
            <div className={style.content} >
                <label htmlFor="product_list_of_recomended">Selecionar Peças:</label>
                { allProducts &&
                    <select name="product_list_of_recomended" id="product_list_of_recomended"
                        onChange={(e)=>{ AddSimilarProduct(e) }}
                    >
                        { allProducts.map((item, i) => {
                            const option = item.id != currentItem.id && <option value={item.id} key={`op_item_${i}`} > {item.name} </option> || null
                            return option
                        }) }
                    </select>
                    ||
                    <p>Carregando produtos...</p>
                }
            </div>

            <p>Produtos selecionados:</p>
            <div className={style.selectionList} >
                { similarLook.length > 0 && similarLook.map((item, i)=> {
                    return (
                        <div className={style.selectedOptionContent} key={`selected_op_similar_${i}`} >
                            <p >{item.name}</p>
                            <button type='button' className={style.selectedBtnRemove} onClick={()=>{ RemoveProduct(i) }} > <i class="fa-solid fa-trash"></i> </button>
                        </div>
                    )
                })
                }
            </div>

            <div className={style.content} >
                <label htmlFor="cover_img">Imagem do Look *</label>
                <FormInputImage
                    name="cover_img"
                    type="file"
                    onChange={(event) => {
                        setLookImg(event.target.files[0])
                    }}
                />
                <img className={style.selectedImage} src={currentLookImg || URL.createObjectURL(lookImg) } alt={`look_img_for_${currentItem.name}`} />
                <p>A imagem deve conter todas as peças selecionadas para maior fidelidade ao look sugerido.</p>
            </div>
        </section>
    )
}