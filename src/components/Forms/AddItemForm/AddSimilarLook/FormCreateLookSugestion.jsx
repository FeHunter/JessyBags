import { useEffect, useState } from 'react'
import style from './FormAddSimilarLook.module.css'
import { toast } from 'react-toastify'
import { FormInputImage } from '../../FormInputImage'
import default_img from '../../../../assets/img/default_img.jpg'
import { ButtonToConfirm, ButtonToDelete } from '../../../Buttons/Buttons'
import { AdminCallEdgeFunctionActions } from '../../../../services/supabase/supabaseEdgeFunctionsCall'
import { APP_DB } from '../../../../AppSettings'
import { FormSection } from '../../FormSection'
import { CreateLook } from './CreateForm/CreateLook'
import { LookCard } from './Looks/LookCard'

export function FormCreateLookSugestion ({ user, mainItem, allProducts }) {


    const MAXSELECTION = 4
    const [loading, setLoading] = useState(false)
    const [allLooks, setAllLooks] = useState([]) // All looks array
    const [looks, setLooks] = useState([]) // The arrays with the looks, espected obj with { clothes: [obj], title: string, description: string }
    const [selectedLook, setSelectedLook] = useState({ clothes: [], title: '', description: ''  }) // Current look array selected with the looks
    const [toEdit, setToEdit] = useState(null)
    // Editing look
    const [editItem, setEditItem] = useState(null)
    const [editLookImg, setEditLookImg] = useState(null)


    useEffect(()=>{
        if (loading) {
            setTimeout(() => {
                setLoading(false)
            }, 200);
        }
    },[loading])


    function AddLook () {
        if (!selectedLook || !editItem) {
            toast("Selecione um produto para adicionar")
            return
        }
        if (!editLookImg) {
            toast("Adicione uma imagem para o look")
            return
        }
        if (selectedLook.length >= MAXSELECTION){
            toast('Limite alcançado, remova alguma peça para adicionar uma nova.')
            return
        }
        // Check if product is already on arrays
        let upt = [...selectedLook]
        const id = editItem.id
        const product = allProducts.find((item) => item.id == id)
        if (upt.find((item) => item.id === product.id)){
            toast('Produto já adicionado')
            return
        }

        // obj to add 
        const add_look = {
            main_item_id: mainItem.id,
            recommendation_item_id: e.id,
            look_img: editLookImg,
        }
        upt.push(add_look)
        console.log(add_look)

        // reset edition input
        setEditItem(null)
        setEditLookImg(null)
    }
    function handleAddLook (look) {
        const index = looks.findIndex((item) => item.look_id == look.look_id)
        // update
        if (index != -1){
            looks[index] = look
            toast('Look Atualizado!')
            setLoading(true)
            return
        }
        // Create a new one
        looks.push(look)
        toast('Look adicionado!')
        // reset
        setToEdit(null)

        setLoading(true)
        return
    }
    function handleEditLook (index) {
        setLoading(true)
        setToEdit(looks[index])
    }

    function RemoveProduct (index) {
        let upt = [...editItem]
        upt.splice(index, 1)
        setEditItem(upt)
    }

    async function DeleteImage () {
        try {
            if (!user){
                toast("Sessão de usuário não encontrada")
                return
            }
            if (!mainItem){
                toast("Produto não identificado. Recarregue a página e tente novamente.")
                return
            }
            const body = {
                bucket_name: APP_DB.supabase.bucket,
                files_path: `produtos/${mainItem.id}`,
                image_name: 'similar_look_image'
            }
            const res = await AdminCallEdgeFunctionActions('delete_images', user.email, body, null)
            console.log(res)
            if (res){
                setEditLookImg(null)
                getLookImage(null)
                toast('Imagem removida com sucesso!')
            }
        }catch (err){
            toast("Erro ao apagar imagem, tente novamente.")
            console.log('Erro to delete image: ', err.message)
        }
    }

    function AddToLooks () {
        if (!editItem || !editLookImg) {
            toast('Selecione uma peça de sugestão')
        }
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
                        return <LookCard key={`look${i}_${look.title}`} MAXSELECTION={MAXSELECTION} look={look} handleToEdit={()=>{ handleEditLook(i) }} />
                    }) }
                </div>
            </FormSection>
        </section>
    )
}