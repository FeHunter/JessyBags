import styleCard from "./ProdcutCard.module.css";
import styleList from "./ProdcutCardList.module.css";
import { useNavigate } from "react-router-dom";
import { CalculateDiscountWithSalesTags, ConverterParaReal } from "../../utils/utils";
import { useEffect, useState } from "react";
import { SupabaseCartItem, SupabaseFavoriteItem } from "../../services/supabase/supabaseSiteAction";
import { useCachedRPC } from "../../services/reactQuery/useCachedResource";
import { ProductCardSalesTags } from "./SalesTags/ProductCardSalesTags";
import { SupabaseGetImage } from '../../services/supabase/supabaseGetImage'

export function ProductCard ({ item, card_list = false }) {

  // CACHE-CONTROL - favorites and cart
  const { data, isLoading, error } = useCachedRPC('get_user_product_state')
  const toggleFavorite = SupabaseFavoriteItem()
  const toggleCart = SupabaseCartItem()

  const [style, setStyle] = useState( card_list && styleList ||  styleCard )
  const navigate = useNavigate()
  const { price_discount } = CalculateDiscountWithSalesTags(item?.sales_tags, item?.price)
  const [productPrice, setProductPrice] = useState(null) // DEFAULT PRODUCT PRICE
  const [favorited, setFavorited] = useState(false)
  const [isOnCart, setIsOnCart] = useState(false)
  // IMAGES
  const [image, setImage] = useState('')
  const [image2, setImage2] = useState(null)

  useEffect(()=>{
      if (!productPrice && item) {
          setProductPrice( price_discount || item.price )
      }
  },[item])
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
  useEffect(()=>{
    if (item) {
      setImage(item.cover_img)
      setImage2(item.segund_img)
      // const formated_cover_img = SupabaseGetImage(`/produtos/${item.id}/cover_image`, 'low')
      // setImage(formated_cover_img)
      // if (item?.segund_img){
      //   const formated_segund_img = SupabaseGetImage(item.segund_img, 'low')
      //   setImage2(formated_segund_img)
      // }
    }
  }, [item])
  useEffect(()=>{
    setStyle(card_list && styleList ||  styleCard)
  },[card_list])
  
  /* FUNCTIONS */
  const goToDetails = () => {
    navigate(`/ProductPage/${item.id}`)
  }
  const Favorite = () => {
    toggleFavorite.mutate({ item_id: item.id, isFavorite: favorited })
  }
  const Cart = async () => {
    const add_remove = isOnCart === 1 ? 0 : 1
    toggleCart.mutate({ item_id: item.id, quantity: add_remove })
  }
  const GetChar = (stringText, size) => {
    let text = []
    for (let index = 0; index <= size; index++) {
        text.push(stringText[index])
    }
    return [...text, '...']
  }

  return (
    <div className={style.prodcutCard}>
      {/* DISPONIBILITY CHECK */}
      { (item.status != 'disponivel' || item.stock === 0) &&
        <div className={style.statusContainer}>
          <p className={style.statusContainerLabel}>
            Produto Indisponível
            <button className={style.button} title={`${!favorited ? 'Favoritar' : 'Remover dos favoritos'}: ${item?.name}`} onClick={Favorite}>
              { favorited && <i class="fa-solid fa-heart-circle-check"></i> || <i class="fa-regular fa-heart"></i> }
            </button>
          </p>
        </div>
      }
      {/* TAGS */}
      { item.sales_tags && <ProductCardSalesTags salesTags={item.sales_tags} customStyle={style?.tagsContainer} /> }
      <div
        className={style.productImage}
        style={{backgroundImage: `URL(${image})`}}
        alt={`Imagem do produto ${item?.name}`}
        onClick={()=>{
          if (!image2) goToDetails()
        }}
      >
        { image2 && <img // Segund image hide on translateX(-100%)
          className={style.segundImage}
          style={{ opacity: image2 ? '1' : '0' }}
          src={image2}
          sizes="(max-width: 768px) calc(100vw - 32px), 960px"
          alt={`Segunda imagem sobre o produto ${item?.name}`}
          onClick={goToDetails}
        />}
      </div>
      {/* ABOUT */}
      <div className={style.prodcutInfos}>
        <button className={style.productName} title={item?.name} onClick={goToDetails}>
          {item && GetChar(item.name, 20)}
        </button>
        { card_list && <p className={style.aboutTextList} >{GetChar(item.about, 80)}</p> }
        <p className={style.productPrice}>
          { price_discount !== 0 && <span style={{ textDecoration: 'line-through'  }} > {ConverterParaReal(item?.price)} </span> }
            &nbsp;
            {ConverterParaReal( productPrice )}
        </p>
        {/* BUTTONS */}
        <div className={style.buttons}>
          <button className={style.button} title={`${!favorited ? 'Favoritar' : 'Remover dos favoritos'}: ${item?.name}`} onClick={Favorite}>
            { favorited && <i class="fa-solid fa-heart-circle-check"></i> || <i class="fa-regular fa-heart"></i> }
          </button>
          <button className={style.button} title={`${isOnCart === 0 ? 'Adicionar ao Carrinho' : 'Remover do Carrinho'}: ${item?.name}`} onClick={Cart}>
            { isOnCart !== 0              
                && <> <i class="fa-solid fa-bag-shopping"></i></>
                || <> <i class="fa-solid fa-plus"></i></>
            } 
          </button>
        </div>
      </div>
    </div>
  )
}
