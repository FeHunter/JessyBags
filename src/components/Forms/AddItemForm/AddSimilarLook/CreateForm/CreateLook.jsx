import { useState } from 'react'
import style from './CreateLook.module.css'
import { ConverterParaReal } from '../../../../../utils/utils'
import { FormInputField } from '../../../FormInputField'
import { Form, Formik } from 'formik'
import { ButtonToConfirm, ButtonToDelete } from '../../../../Buttons/Buttons'
import { FormInputImage } from '../../../FormInputImage'
import default_img from '../../../../../assets/img/default_img.jpg'

export function CreateLook ({ mainItem, MAXSELECTION, allProducts }){

    const [look, setLook] = useState([])
    const lookObj = { clothes: [], title: '', description: ''  } // on clothes espected a obj with { id: number, qtd: number }
    const [img, setImg] = useState(null)

    const ClothesSelection = () => {
        const elements = []
        for (let i=0; i < MAXSELECTION; i++){
            elements.push(
                <div key={`option_clothes_${i}`} className={style.cardSelectClothes} >
                    <div className={style.cardSelectClothesSelection} >
                        <label htmlFor={`select_${i}_op`}>{i + 1}° Opção</label>
                        <select className={style.addClothesSelect} name="product_list_of_recomended" id={`select_${i}_op`} >
                            <option value="none">Selecione uma roupa</option>
                            { allProducts.map((item, i) => {
                                const option = item.id != mainItem.id && <option value={item.id} key={`op_item_${i}`} > {item.name} | {item.price && ConverterParaReal(item.price)} </option> || null
                                return option
                            }) }
                        </select>
                    </div>
                    <div className={style.cardSelectClothesQtd}>
                        <label htmlFor={`select_qtd_${i}_op`}>Qtd</label>
                        <input className={style.cardSelectClothesQtdInput} id={`select_qtd_${i}_op`} type='number' placeholder='0' min={1} max={1} />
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

    return (
        <section className={style.container} >

            {/* TEXT */}
            <div className={style.TextContainer} >
                <p className={style.warningText} >Adicione até {MAXSELECTION} produtos para composição do look.</p>
                <Formik>
                    <section className={style.textArea} >
                        <div className={style.textAreaField}>
                            <label htmlFor="look_title"> Título para o Look </label>
                            <FormInputField id='look_title' placeholder="Título do Look" />
                        </div>
                        <div className={style.textAreaField}>
                            <label htmlFor="look_description"> Descrição do Look </label>
                            <FormInputField id='look_description' as='textarea' placeholder="Fale brevemente sobre o look..." />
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
                        setImg(event.target.files[0])
                    }}
                />
                <img className={style.selectedImage} src={(img && URL.createObjectURL(img)) || default_img } alt={`look_img_for_}`} />
                
                {/* Remove image */}
                <span className={style.removeImageBtn}> { img &&  <ButtonToDelete lable='Remover foto' onClick={RemoveImage} /> } </span>
                <p>A imagem deve conter todas as peças selecionadas para maior fidelidade ao look sugerido.</p>
                
            </div>

            {/* Buttons */}
            <div className={style.buttonsContainer} >
                <ButtonToConfirm type={'button'} icon={'Adicionar Look'} title={`Salvar look: ${look.title}`} />
                <ButtonToConfirm type={'button'} icon={'Remover Look'} title={`Remover look: ${look.title}`} />
            </div>

        </section>
    )
}