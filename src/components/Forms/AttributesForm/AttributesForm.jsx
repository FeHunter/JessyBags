import { useEffect, useState } from 'react'
import { FormInputField } from '../FormInputField'
import { FormSection } from '../FormSection'
import { ItemForm } from '../ItemForm'
import style from './AttributesForm.module.css'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import { toast } from 'react-toastify'
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions'
import { AttributeBox } from './AttributeBox'

export function AttributesForm ({ getAttributes, item_id }) {
    
    const [attributes, setAttributes] = useState({
        colors: [],
        size: [],
        item_id: item_id || '',
    })

    const [size, setSize] = useState('')
    const [colors, setColors] = useState({
        color: '',
        color_name: ''
    })

    // Load saved data
    useEffect(()=>{
        LoadAttributes ()
    },[item_id])
    const LoadAttributes = async () => {
        // only to edit
        if (item_id) {
            const data = await SelectOnTableWhere('storeTest_attributes', '*', 'item_id', item_id, true)
            const colors = data.colors
            const size = data.size
            setAttributes({...attributes, colors: colors, size: size})
        }
    }

    const AddSize = () => {
        if (size.length > 0){
            let upt = attributes.size
            upt.push(size)
            setAttributes({...attributes, size: upt, item_id: item_id || ''})
            setSize('')
        }else {
            toast('Valor do tamanho inválido')
        }
    }

    const AddColors = () => {
        if (colors.color != '' && colors.color_name.length > 0){
            let upt = attributes.colors
            upt.push(colors)
            setAttributes({...attributes, colors: upt, item_id: item_id || '' })
            setColors({ color: '', color_name: '' })
        }else {
            toast('Valores de cores inválidos')
        }
    }

    // Return all chances
    useEffect(()=>{
        const json_colors = JSON.stringify(attributes.colors)
        const json_dize = JSON.stringify(attributes.size)
        const get_data = {...attributes, colors: json_colors, size: json_dize}
        getAttributes(get_data)
    },[attributes])


    // findex Index of item on array
    const GetIndexOnArray = (item, array) => {
        return array.findIndex((s) => s == item)
    }

    // Local componentes
    const SizeBox = (size) => {

        const remove = () => {
            let upt = attributes.size
            const i = GetIndexOnArray(size, upt)
            if (i != -1){
                upt.splice(i, 1)
                setAttributes({...attributes, size: upt})
            }
        }

        return (
            <AttributeBox onClick={()=>{remove()}}>
                <p>{size}</p>
            </AttributeBox>
        )
    }
    const ColorBox = (color) => {
        const boxSize = 25
        
        const remove = () => {
            let upt = attributes.colors
            const i = GetIndexOnArray(color, upt)
            if (i != -1){
                upt.splice(i, 1)
                setAttributes({...attributes, colors: upt})
            }
        }

        return (
            <AttributeBox onClick={()=>{remove()}}>
                <div style={{
                    width: `${boxSize}px`,
                    height: `${boxSize}px`,
                    backgroundColor: `${color.color}`,
                }}> </div>
                <p>{color.color_name}</p>
            </AttributeBox>
        )
    }

    return (
        <FormSection label='Tamanhos & Cores' startHidden={true} >
            <ItemForm>
                <label htmlFor="size">Tamanho</label>
                <FormInputField id="size" name="size" placeholder='32, 38... P, M, G...' value={size} onChange={(e)=>{setSize(e.target.value)}} />
                <ButtonToConfirm type={'button'} icon={'Adicionar'} onClick={()=>{ AddSize() }} />
                <div className={style.viewValueContainer}>
                    {attributes && attributes.size.length > 0 && attributes.size.map((s, i) => {
                        return <span key={`att_${i}_product_size`}> {SizeBox(s)} </span>
                    })}
                </div>
            </ItemForm>
            <ItemForm>
                <label htmlFor="color">Cor</label>
                <div className={style.colorSelection}>
                    <input type="color" name="color" id="color" value={colors.color} onChange={(e)=>{
                        setColors({...colors, color: e.target.value})
                    }} />
                    <p>Cor selecionada: <span style={{color: colors.color}}> {colors.color_name} </span> </p>
                </div>
                <label htmlFor="color_name">Nome para a Cor</label>
                <FormInputField id="color_name" name="color_name" value={colors.color_name} placeholder='Dourado, Prata...' onChange={(e)=>{
                    setColors({...colors, color_name: e.target.value})
                }} />
                <ButtonToConfirm type={'button'} icon={'Adicionar'} onClick={()=>{AddColors()}} />
                <div className={style.viewValueContainer}>
                    {attributes.colors.length > 0 && attributes.colors.map((c, i) => {
                        return <span key={`att_${i}_product_size`}>{ColorBox(c)}</span>
                    })}
                </div>
            </ItemForm>
        </FormSection>
    )
}