import { useNavigate } from "react-router-dom";
import style from "./ProdcutCard.module.css";
import { ToastContainer, toast } from "react-toastify";
import { ConverterParaReal } from "../../utils/utils";
import { useEffect, useState } from "react";
import PagesRoutes from "../../assets/PagesRoutes";
import { AddRemoveToCart, GetUser } from "../../services/supabase/supabaseSiteAction";
import { SelectOnTableWhere } from "../../services/supabase/supabaseActions";
import { SuapbaseCallEdgeFunction } from "../../services/supabase/supabaseEdgeFunctionsCall";

export function ProdcutCard({ item }) {

  /* VARIABLES */
  const navigate = useNavigate()
  const user = GetUser()
  const [favorited, setFavorited] = useState(false)
  const [isOnCart, setIsOnCart] = useState(false)


  /* USE EFFECTS */
  useEffect(()=>{
    if (item) VerifyOnCard()
  }, [item])
  useEffect(()=>{
    if (user){
      FirstCheckFavorited()
    }
  }, [user])

  
  /* FUNCTIONS */
  const goToDetails = () => {
    navigate(`/ProductPage/${item.id}`)
    // Recarregar somente na página do produto
    if (window.location.pathname.includes("/ProductPage/")) {
      location.reload()
    }
  }
  
  // Favorite
  const FirstCheckFavorited = async () => {
    if (user){
      const data = await SelectOnTableWhere('storeTest_favorites', 'item_id', 'item_id', item.id)
      if (data) setFavorited(true)
      else setFavorited(false) 
    }
  }
  const EF_FavoriteItem = async () => {
    if (item.id){
      const data = await SuapbaseCallEdgeFunction('userProductActions', {item_id: item.id, instruction: 'favorite'})
      setFavorited(data.favorited)
    }
  }

  // Add to Cart
  const VerifyOnCard = async () => {
    const onCart = await AddRemoveToCart({item_id: item.id, qtd: 1}, 'get')
    setIsOnCart(onCart)
  }
  const AddRemoveToCartButton = async () => {
    if (!IsUserOn()) {
      navigate(PagesRoutes.LoginPage)
      return
    } 
    if (user == null || user == undefined) navigate(PagesRoutes.location) 
    const action = isOnCart ? 'remove' : 'add'
    const status = await AddRemoveToCart({item_id: item.id, qtd: 1}, action)
    setIsOnCart(status)
  }

  const GetChar = (size) => {
      let text = []
      for (let index = 0; index <= size; index++) {
          text.push(item.about[index])
      }
      return [...text, '...']
  }

  const IsUserOn = () => {
    if (user) return true
    else false
  }

  const default_img = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

  return (
    <div className={style.prodcutCard}>
      <ToastContainer/>
      {(item.status != 'disponivel' || item.stock === 0) && <div className={style.statusContainer}> <p className={style.statusContainerLabel}>{item.status}</p> </div>}
      <div className={style.productImage}>
        <img
          src={item.cover_img || default_img}
          alt={`${item.name}_image`}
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
          <span className={style.button} onClick={AddRemoveToCartButton}>
            { isOnCart
                && <> <i title="Remover do Carrinho" class="fa-solid fa-bag-shopping"></i></>
                || <> <i title="Adicionar ao Carrinho" class="fa-solid fa-plus"></i></>
            } 
          </span>
        </div>
      </div>
    </div>
  );
}
