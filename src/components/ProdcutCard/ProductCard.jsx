import { useNavigate } from "react-router-dom";
import styleCard from "./ProdcutCard.module.css";
import styleList from "./ProdcutCardList.module.css";
import { ConverterParaReal } from "../../utils/utils";
import { useEffect, useState } from "react";
import { GetProductUniqueImage, GetUser, SupabaseCartItem, SupabaseFavoriteItem, VerifyFavoritedItem, VerifyOnCartItem } from "../../services/supabase/supabaseSiteAction";
import { useCachedRPC } from "../../services/reactQuery/useCachedResource";

export function ProductCard ({ item, card_list = false }) {

  // CACHE-CONTROL - favorites and cart
  const { data, isLoading, error } = useCachedRPC('get_user_product_state', 5)

  const [style, setStyle] = useState( card_list && styleList ||  styleCard )
  const navigate = useNavigate()
  const [image, setImage] = useState(item.cover_img)
  const [image2, setImage2] = useState(null)
  const [favorited, setFavorited] = useState(false)
  const [isOnCart, setIsOnCart] = useState(false)


  useEffect(()=>{
    // Verify if it's favorited or on cart
    if (!isLoading && data){
      const favoritesSet = new Set(data.favorites)
      const cartMap = new Map(
        data.cart.map(item => [item.product_id, item.quantity])
      )
      const isFavorite = favoritesSet.has(item.id)
      setFavorited(isFavorite)
      const quantity = cartMap.get(item.id) ?? 0
      setIsOnCart(quantity)
    }
  },[isLoading])
  useEffect(()=>{
    if (item) {
      LoadSegundImage()
      setImage(item.cover_img)
    }
  }, [item])
  useEffect(()=>{
    setStyle(card_list && styleList ||  styleCard)
  },[card_list])

  
  /* FUNCTIONS */
  const goToDetails = () => {
    navigate(`/ProductPage/${item.id}`)
    // Recarregar somente na página do produto
    if (window.location.pathname.includes("/ProductPage/")) {
      location.reload()
    }
  }
  const LoadSegundImage = async () => {
    // load segund image
    const img = await GetProductUniqueImage('storeTest_Images', `produtos/${item.id}/`)
    setImage2(img)
  }
  const EF_FavoriteItem = async () => {
    // if (item){
    //   const data = await SupabaseFavoriteItem(item.id)
    //   setFavorited(data)
    // }
  }
  const Cart = async () => {
    // if (item){
    //   const data = await SupabaseCartItem(item.id, 1) // Fix to user quantity choosen
    //   setIsOnCart(data)
    // }
  }

  const GetChar = (size) => {
      let text = []
      for (let index = 0; index <= size; index++) {
          text.push(item.about[index])
      }
      return [...text, '...']
  }

  const default_img = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

  return (
    <div className={style.prodcutCard}>
      {(item.status != 'disponivel' || item.stock === 0) && <div className={style.statusContainer}> <p className={style.statusContainerLabel}> Produto Indisponível </p> </div>}
      <div className={style.productImage} style={{backgroundImage: `URL(${image})`}} >
        <img // Segund image hide on translateX(-100%)
          className={style.segundImage}
          src={image2 || default_img}
          alt={`${item.name}_image2`}
          onClick={goToDetails}
        />
      </div>
      <div className={style.prodcutInfos}>
        <p className={style.productName} onClick={goToDetails}>
          {item && GetChar(20)}
        </p>
        <p className={style.productPrice}>{ConverterParaReal(item.price)}</p>
        <div className={style.buttons}>
          <span className={style.button} onClick={EF_FavoriteItem}>
            { favorited && <i class="fa-solid fa-heart-circle-check"></i> || <i class="fa-regular fa-heart"></i> }
          </span>
          <span className={style.button} onClick={Cart}>
            { isOnCart !== 0
                && <> <i title="Remover do Carrinho" class="fa-solid fa-bag-shopping"></i></>
                || <> <i title="Adicionar ao Carrinho" class="fa-solid fa-plus"></i></>
            } 
          </span>
        </div>
      </div>
    </div>
  )
}
