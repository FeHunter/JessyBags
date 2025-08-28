import { useNavigate } from "react-router-dom";
import style from "./ProdcutCard.module.css";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import PagesRoutes from "../../assets/PagesRoutes";
import { ConverterParaReal } from "../../utils/utils";
import { PaymentOptions } from "../default/payment_options/PaymentOptions";

export function ProdcutCard({ item }) {
  const navigate = useNavigate()

  const goToDetails = () => {
    navigate(`/ProductPage/${item.id}`)
    // Recarregar somente na página do produto
    if (window.location.pathname.includes("/ProductPage/")) {
      location.reload()
    }
  }

  return (
    <div className={style.prodcutCard}>
      <ToastContainer/>
      <div className={style.productImage}>
        <img
          src={"https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"}
          // alt={`${item.name}_image`}
          onClick={goToDetails}
        />
      </div>
      <div className={style.prodcutInfos}>
        <p className={style.productName} onClick={goToDetails}> {item.name} </p>
        <p className={style.colors}>2 cores</p>
        <p className={style.productPrice}>{ConverterParaReal(item.price)}</p>
        <PaymentOptions price={item.price} />
      </div>
    </div>
  );
}
