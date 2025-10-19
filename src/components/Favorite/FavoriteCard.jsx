import { useEffect, useState } from 'react'
import style from './FavoriteCard.module.css'
import { SelectOnTableWhere } from '../../services/supabase/supabaseActions'
import { SetFavoriteItem } from '../../services/supabase/supabaseSiteAction'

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

    const mockImg = 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'

    return (
        <div className={style.cardContainer}>
            <img className={style.imageContent} src={item && item.cover_img || mockImg} alt="" />
            <div className={style.textContent}>
                <div className={style.textContentHeader}>
                    <p>{item.name}</p>
                    <p>R$ {item.price} </p>
                </div>
            </div>
            <div className={style.buttons}>
                <button className={style.addCartBtn}> <i class="fa-solid fa-bag-shopping"></i> Adicionar </button>
                <button className={style.removeBtn} onClick={()=>{ FavoriteItem() }}> <i class="fa-solid fa-trash-can"></i> </button>
            </div>
        </div>
    )
}