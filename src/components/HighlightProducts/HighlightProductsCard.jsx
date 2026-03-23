import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from "react";
import { SupabaseCartItem, SupabaseFavoriteItem } from "../../services/supabase/supabaseSiteAction";
import { GetCharOfString } from '../../utils/utils'
import { useCachedRPC } from "../../services/reactQuery/useCachedResource";
import style from './HighlightsGrade.module.css'

export function HighlightProductsCard ({item, index}) {

     // CACHE-CONTROL - favorites and cart
    const { data, isLoading, error } = useCachedRPC('get_user_product_state')
    const toggleFavorite = SupabaseFavoriteItem()
    const toggleCart = SupabaseCartItem()

    const [favorited, setFavorited] = useState(false)
    const [isOnCart, setIsOnCart] = useState(false)
    const styleByCard = [style.item1, style.item2, style.item3]
    const navigate = useNavigate()
    
    // USE EFFECT
    useEffect(()=>{
        // Verify if it's favorited or on cart
        if (!isLoading && data){
            const favoritesSet = new Set(data.favorites)
            const isFavorite = favoritesSet.has(item.id)
            setFavorited(isFavorite)

            const cartMap = new Map(
                data.cart.map(cart_item => [cart_item.item_id, cart_item.quantity])
            )
            const quantity = cartMap.get(item.id) ?? 0
            setIsOnCart(quantity)
        }
    },[data, isLoading])

    // FUNCTIONS
    const Favorite = () => {
        toggleFavorite.mutate({ item_id: item.id, isFavorite: favorited })
    }
    const Cart = async () => {
        const add_remove = isOnCart === 1 ? 0 : 1
        toggleCart.mutate({ item_id: item.id, quantity: add_remove })
    }
    const goToDetails = () => {
        navigate(`/ProductPage/${item.id}`)
        // Recarregar somente na página do produto
        if (window.location.pathname.includes("/ProductPage/")) {
            location.reload()
        }
    }

    const bannerImg = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <div className={styleByCard[index]} >
            <img className={style.image} src={item.cover_img || bannerImg} alt="" />
            <div className={style.buttons}>
                <button className={style.name} onClick={()=>{ goToDetails() }} >{ GetCharOfString(item.name, 15) }</button>
                <button className={style.button1} onClick={Favorite} >
                    { favorited && <i class="fa-solid fa-heart-circle-check"></i> || <i class="fa-regular fa-heart"></i> }
                </button>
                <button className={style.button2} onClick={Cart} >
                    { isOnCart !== 0              
                        && <> <i class="fa-solid fa-bag-shopping"></i></>
                        || <> <i class="fa-solid fa-plus"></i></>
                    } 
                </button>
            </div>
        </div>
    )
}