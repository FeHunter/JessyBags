import { useEffect, useState } from 'react'
import style from './FormAddTag.module.css'
import { FormInputField } from './FormInputField'
import { FormSection } from './FormSection'
import { SelectOnTableWhere } from '../../services/supabase/supabaseActions'
import { ItemForm } from './ItemForm'
import { Button } from '../default/buttons/Buttons'
import { toast } from 'react-toastify'

export function FormAddTag ({getTags, toEdit}) {

    const [tags, setTags] = useState([])

    // type tag
    const [typeTag, setTypeTag] = useState('')

    // Load tags
    const [loadedTags, setLoadedTags] = useState([])
    useEffect(()=>{
        LoadTagsDB()
    },[])
    const LoadTagsDB = async () => {
        // get already selected tags for the product
        if (toEdit){
            const data_selected = toEdit && await SelectOnTableWhere('storeTest_itens_tags', '*, storeTest_tags(name)', 'item_id', toEdit.id, false)
            let upt_selected = []
            for (const tag of data_selected){
                upt_selected.push(tag.storeTest_tags.name)
            }
            setTags(upt_selected)
        }
        // get all saved tags 
        const data_all_tags = await SelectOnTableWhere('storeTest_tags', '*', '', '', false)
        if (data_all_tags){
            let upt_all_tags = []
            for (const tag of data_all_tags){
                upt_all_tags.push(tag.name)
            }
            setLoadedTags(upt_all_tags)
        }
    }

    const AddTag = () => {
        const isOnTags = loadedTags.find((item) => item.toLocaleLowerCase() == typeTag.toLocaleLowerCase() )
        const isOnTagList = tags.find((item) => item == typeTag.toLocaleLowerCase())
        if (!isOnTags && !isOnTagList && typeTag != '' && typeTag != 'Selecionar tags'){
            setTags((prev) => [...prev, typeTag.toLocaleLowerCase()])
            setTypeTag('')
        }else {
            toast("Tag já adicionada ou inválida")
        }
    }

    const AddTagBySelecter = (value) => {
        const isOnTagList = tags.find((item) => item == value.toLocaleLowerCase())
        if (!isOnTagList && value != '' && value != 'Selecionar tags'){
            setTags((prev) => [...prev, value.toLocaleLowerCase()])
            setTypeTag('')
        }else {
            toast("Tag já adicionada ou inválida")
        }
    }

    const RemoveTag = (tag) => {
        const i = tags.findIndex((item) => item == tag.toLocaleLowerCase())
        if (i != -1){
            let upt = tags
            upt.splice(i, 1)
            toast("Tag removida da lista")
            setTags(upt)
            setTypeTag(' ')
            // fix to change state on screen
            setTimeout(() => {
                setTypeTag('')
            }, 100);
        }
    }

    // return selecteds tags
    useEffect(()=>{
        getTags(tags)
    }, [tags])

    return (
        <FormSection>
            <ItemForm>
                <label htmlFor="add_tag">Adicionar nova Tag</label>
                <FormInputField id="add_tag" name="add_tag" value={typeTag} onChange={(e)=> { setTypeTag(e.target.value) }} placeholder="tag para o produto: prata, ouro, amarelo..." />
                <Button type='button' label={'Adicionar Tag'} onClick={()=>{ AddTag() }} />
            </ItemForm>
            <ItemForm>
                <label htmlFor="select_tag">Selecionar Tags salvas anteriormente</label>
                <select name="select_tag" id="select_tag" value={'Selecionar tags'} onChange={(e) => { AddTagBySelecter(e.target.value) }} >
                    <option value="Selecionar tags">Selecionar tags</option>
                    {loadedTags.length > 0 && loadedTags.map((t, i) => {
                        return <option key={`op_i_${i}`} >{t}</option>
                    })}
                </select>
            </ItemForm>
            <ItemForm>
                <p>Tags do Produto</p>
                <ul className={style.myTagContainer} >
                    {tags.length > 0 && tags.map((t, i) => {
                        return <li className={style.liItem} key={`selected_tag_${i}`}>
                            <p>{t}</p>
                            <button type='button' className={style.removeBtn} onClick={()=>{ RemoveTag(t) }}><i class="fa-solid fa-trash"></i></button>
                        </li>
                    })}
                </ul>
            </ItemForm>
        </FormSection>
    )
}