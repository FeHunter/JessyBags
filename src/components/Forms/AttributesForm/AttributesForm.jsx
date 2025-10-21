import { useEffect, useState } from 'react'
import { FormInputField } from '../FormInputField'
import { FormSection } from '../FormSection'
import { ItemForm } from '../ItemForm'
import style from './AttributesForm.module.css'

export function AttributesForm ({ getAttributes }) {
    
    const [attributes, setAttributes] = useState({
        color: '',
        color_name: '',
        size: ''
    })

    useEffect(()=>{
        getAttributes(attributes)
    },[attributes])

    return (
        <FormSection>
            <ItemForm>
                <label htmlFor="size">Tamanho</label>
                <FormInputField id="size" name="size" placeholder='32, 38... Pequeno, Médio' value={attributes.value} onChange={(e)=>{setAttributes({...attributes, size: e.target.value})}} />
            </ItemForm>
            <ItemForm>
                <label htmlFor="color">Cor</label>
                <div className={style.colorSelection}>
                    <input type="color" name="color" id="color" value={attributes.color} onChange={(e)=>{ setAttributes({...attributes, color: e.target.value}) }} />
                    <p>Cor selecionada: <span style={{color: attributes.color}}> {attributes.color} </span> </p>
                </div>
                <label htmlFor="color_name">Nome para a Cor</label>
                <FormInputField id="color_name" name="color_name" value={attributes.color_name} placeholder='Dourado, Prata...' onChange={(e)=>{ setAttributes({...attributes, color_name: e.target.value}) }} />
            </ItemForm>
        </FormSection>
    )
}