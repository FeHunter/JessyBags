import { useEffect, useState } from 'react'
import { FormInputField } from '../FormInputField'
import { FormSection } from '../FormSection'
import { ItemForm } from '../ItemForm'
import style from './AttributesForm.module.css'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import { toast } from 'react-toastify'
import { SelectOnTableWhere } from '../../../services/supabase/supabaseActions'

export function AttributesForm ({ getAttributes, item_id }) {
    
    const [attributes, setAttributes] = useState({
        colors: [],
        size: [],
        item_id: '',
    })

    const [size, setSize] = useState('')
    const [colors, setColors] = useState({
        color: '',
        color_name: ''
    })

    // Load saved data
    useEffect(()=>{
        LoadAttributes ()
    },[])
    const LoadAttributes = async () => {
        // only to edit
        if (item_id) {
            const data = await SelectOnTableWhere('storeTest_attributes', '*', 'item_id', item_id, true)
            const colors = JSON.parse(data.colors)
            const size = JSON.parse(data.size)
            setAttributes({...attributes, colors: colors, size: size})
        }
    }

    const AddSize = () => {
        if (size.length > 0){
            let upt = attributes.size
            upt.push(size)
            setAttributes({...attributes, size: upt})
            setSize('')
        }else {
            toast('Valor do tamanho inválido')
        }
    }

    const AddColors = () => {
        if (colors.color != '' && colors.color_name.length > 0){
            let upt = attributes.colors
            upt.push(colors)
            setAttributes({...attributes, colors: upt})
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

    return (
        <FormSection>
            <ItemForm>
                <label htmlFor="size">Tamanho</label>
                <FormInputField id="size" name="size" placeholder='32, 38... Pequeno, Médio' value={size} onChange={(e)=>{setSize(e.target.value)}} />
                <ButtonToConfirm type={'button'} icon={'Adicionar'} onClick={()=>{ AddSize() }} />
                <div>
                    {attributes.size.length > 0 && attributes.size.map((s, i) => {
                        return <p key={`att_${i}_product_size`}>{s}</p>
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
                <div>
                    {attributes.colors.length > 0 && attributes.colors.map((c, i) => {
                        return <p key={`att_${i}_product_size`} style={{color: c.color}}>{c.color_name}</p>
                    })}
                </div>
            </ItemForm>
        </FormSection>
    )
}