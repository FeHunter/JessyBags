import { useEffect, useState } from 'react'
import style from './FavoriteCard.module.css'
import { SelectOnTableWhere } from '../../services/supabase/supabaseActions'
import { SetFavoriteItem } from '../../services/supabase/supabaseSiteAction'
import { useNavigate } from 'react-router-dom'

export function FavoriteCard ({item}){

    const [favorited, setFavorited] = useState(false)
        useEffect(()=> {
            CheckFavorited()
        })
        const CheckFavorited = async () => {
            const data = await SelectOnTableWhere('storeTest_favorites', 'item_id', 'item_id', item.id)
            if (data && data.item_id == item.id) setFavorited(true)
        }

    const FavoriteItem = async () => {
        if (item) {
            const favorited = await SetFavoriteItem(item.id)
            setFavorited(favorited)
            CheckFavorited()
        }
    }

    const navigate = useNavigate()
    const goToDetails = () => {
        navigate(`/ProductPage/${item.id}`)
        // Recarregar somente na página do produto
        if (window.location.pathname.includes("/ProductPage/")) {
            location.reload()
        }
    }

    const GetChar = (size) => {
        let text = []
        for (let index = 0; index <= size; index++) {
            text.push(item.about[index])
        }
        return [...text, '...']
    }

    const mockImg = 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'

    return (
        <div className={style.cardContainer}>
            <img onClick={()=>{ goToDetails() }}  className={style.imageContent} src={item && item.cover_img || mockImg} alt="" />
            <div className={style.textContent}>
                <div className={style.textContentHeader}>
                    <p onClick={()=>{ goToDetails() }} >{item && GetChar(10)}</p>
                    <p>R$ {item.price} </p>
                </div>
            </div>
            <div className={style.buttons}>
                <button className={style.addCartBtn} type='button' > <i class="fa-solid fa-bag-shopping"></i> Adicionar </button>
                <button className={style.removeBtn} type='button' onClick={()=>{ FavoriteItem() }}> <i class="fa-solid fa-trash-can"></i> </button>
            </div>
        </div>
    )
}