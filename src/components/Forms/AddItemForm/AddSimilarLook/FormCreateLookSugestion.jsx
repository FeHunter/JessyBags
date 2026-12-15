import { useEffect, useState } from 'react'
import style from './FormAddSimilarLook.module.css'
import { toast } from 'react-toastify'
import { FormInputImage } from '../../FormInputImage'
import default_img from '../../../../assets/img/default_img.jpg'
import { ButtonToConfirm, ButtonToDelete } from '../../../Buttons/Buttons'
import { AdminCallEdgeFunctionActions } from '../../../../services/supabase/supabaseEdgeFunctionsCall'
import { APP_SETTINGS } from '../../../../shared/config/AppSettings'
import { FormSection } from '../../FormSection'
import { CreateLook } from './CreateForm/CreateLook'
import { LookCard } from './Looks/LookCard'

export function FormCreateLookSugestion ({ user, currentLooks, mainItem, allProducts, handleLooks, handleToRemove }) {

    const MAXSELECTION = 4
    const [loading, setLoading] = useState(false)
    const [allLooks, setAllLooks] = useState([]) // All looks array
    const [looks, setLooks] = useState(currentLooks || []) // The arrays with the looks, espected obj with { clothes: [obj], title: string, description: string }
    const [selectedLook, setSelectedLook] = useState({ clothes: [], title: '', description: ''  }) // Current look array selected with the looks
    const [toEdit, setToEdit] = useState(null)
    // Editing look
    const [editItem, setEditItem] = useState(null)
    const [editLookImg, setEditLookImg] = useState(null)
    // removed list
    const [toRemove, setToRemove] = useState([])


    useEffect(()=>{
        if (loading) {
            setTimeout(() => {
                setLoading(false)
            }, 200);
        }
    },[loading])
    useEffect(()=>{
        // update current looks, using main item as reference
        if (!mainItem.similar_to_look) return
        let upt_looks = [...mainItem.similar_to_look]
        upt_looks.forEach((look)=>{
            look.img = getLookImage(look.look_id)
            return look
        })
        setLooks(upt_looks)
    },[])
    useEffect(()=>{
        // update father component with updates on looks
        handleLooks(looks)
    },[looks, loading])
    useEffect(()=>{
        // return list to remove looks, this is used to images
        handleToRemove(toRemove)
    },[toRemove])

    function handleAddLook (look) {
        const index = looks.findIndex((item) => item.look_id == look.look_id)
        // update
        if (index != -1){
            looks[index] = look
            toast('Look Atualizado!')
            setLoading(true)
            resetEditonForm()
            return
        }
        // Create a new one
        looks.push(look)
        toast('Look adicionado!')

        resetEditonForm()
        
        setLoading(true)
        return
    }
    function handleEditLook (index) {
        setLoading(true)
        setToEdit(looks[index])
    }
    function handleRemoveLook (item) {
        const index = looks.findIndex((list_item) => list_item.look_id == item.look_id)
        if (index != -1){
            // add to list to remove
            setToRemove([...toRemove, looks[index]])
            // remove from current list
            let upt = looks
            upt.splice(index, 1)
            setLooks(upt)
            toast('Look removido!')
            setLoading(true)
            resetEditonForm()
            return
        }
        toast('Look não identificado.')
        setLoading(true)
    }

    const resetEditonForm = () => {
        setToEdit(null)
        setLoading(true)
    }
    const getLookImage = (look_id) => {
        if (!mainItem.look_image) return null
        const img_url = mainItem.look_image.find((item) => item?.id == look_id)
        return img_url?.url || null
    }

    return (
        <section className={style.container} >
            {/* Add new look */}
            <FormSection label='Adicionar novo look' >
                <div className={style.content} >
                    <p style={{ width: '100%', fontSize: '1.2em', textAlign: 'center', margin: '1% 0%' }} >
                        Adicione até {MAXSELECTION} produtos para composição do look.
                    </p>
                    { (allProducts && !loading)
                        && <CreateLook
                            toEdit={toEdit}
                            allProducts={allProducts}
                            mainItem={mainItem}
                            MAXSELECTION={MAXSELECTION}
                            handleAddLook={handleAddLook}
                            handleRemoveLook={handleRemoveLook}
                            handleCancelEditon={resetEditonForm}
                        />
                        || <p>Carregando produtos...</p>
                    }
                </div>
            </FormSection>
            {/* Current Saved looks */}
            <FormSection label='Looks desta peça' startHidden={true} >
                <p>Produtos selecionados:</p>
                <div className={style.currentSavedLooks} >
                    { !loading && looks.length > 0 && looks.map((look, i) => {
                        return <LookCard key={`look${i}_${look.title}`} look={look} handleToEdit={()=>{ handleEditLook(i) }} />
                    }) }
                </div>
            </FormSection>
        </section>
    )
}
