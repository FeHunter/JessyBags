import { useNavigate } from "react-router-dom";
import style from "./ProdcutCard.module.css";
import { ToastContainer, toast } from "react-toastify";
import { ConverterParaReal } from "../../utils/utils";
import { PaymentOptions } from "../default/payment_options/PaymentOptions";
import { InsertOnTable } from "../../services/supabase/supabaseActions";
import { useEffect, useState } from "react";
import PagesRoutes from "../../assets/PagesRoutes";

export function ProdcutCard({ item }) {

  const navigate = useNavigate()
  const goToDetails = () => {
    navigate(`/ProductPage/${item.id}`)
    // Recarregar somente na página do produto
    if (window.location.pathname.includes("/ProductPage/")) {
      location.reload()
    }
  }

  const [userUID, setUserUID] = useState(null)
  useEffect(()=>{ getUserUID() }, [])
  const getUserUID = () => {
    const user = JSON.parse(localStorage.getItem('local_user'))
    if (user) setUserUID(user.id)
  }

  const FavoriteItem = () => {
    if (userUID){
      InsertOnTable('storeTest_favorites', {item_id: item.id, user_uid: userUID}, ['item_id', 'user_uid'])
    }else {
      navigate(PagesRoutes.LoginPage)
    }
  }

  const AddToCart = () => {

  }

  const default_img = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

  return (
    <div className={style.prodcutCard}>
      <ToastContainer/>
      <div className={style.productImage}>
        <img
          src={item.cover_img || default_img}
          alt={`${item.name}_image`}
          onClick={goToDetails}
        />
      </div>
      <div className={style.prodcutInfos}>
        <p className={style.productName} onClick={goToDetails}> {item.name} </p>
        {/* <p className={style.colors}>2 cores</p> */}
        <p className={style.productPrice}>{ConverterParaReal(item.price)}</p>
        <PaymentOptions price={item.price} />
        <div className={style.buttons}>
          <span className={style.button} onClick={FavoriteItem}> <i class="fa-regular fa-heart"></i> </span>
          <span className={style.button} onClick={AddToCart}> <i class="fa-solid fa-cart-plus"></i> </span>
        </div>
      </div>
    </div>
  );
}
