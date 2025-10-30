import { useNavigate } from "react-router-dom";
import style from "./ProdcutCard.module.css";
import { ToastContainer, toast } from "react-toastify";
import { ConverterParaReal } from "../../utils/utils";
import { PaymentOptions } from "../default/payment_options/PaymentOptions";
import { useEffect, useState } from "react";
import PagesRoutes from "../../assets/PagesRoutes";
import { SetFavoriteItem } from "../../services/supabase/supabaseSiteAction";
import { SelectOnTableWhere } from "../../services/supabase/supabaseActions";

export function ProdcutCard({ item }) {

  const navigate = useNavigate()
  const goToDetails = () => {
    navigate(`/ProductPage/${item.id}`)
    // Recarregar somente na página do produto
    if (window.location.pathname.includes("/ProductPage/")) {
      location.reload()
    }
  }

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
    }
  }

  const AddToCart = () => {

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
      <ToastContainer/>
      {item.status != 'disponivel' && <div className={style.statusContainer}> <p className={style.statusContainerLabel}>{item.status}</p> </div>}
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
        {/* <p className={style.colors}>2 cores</p> */}
        <p className={style.productPrice}>{ConverterParaReal(item.price)}</p>
        {/* <PaymentOptions price={item.price} /> */}
        <div className={style.buttons}>
          <span className={style.button} onClick={FavoriteItem}>
            { favorited && <i class="fa-solid fa-heart-circle-check"></i> || <i class="fa-regular fa-heart"></i> }
          </span>
          <span className={style.button} onClick={AddToCart}> <i class="fa-solid fa-cart-plus"></i> </span>
        </div>
      </div>
    </div>
  );
}
