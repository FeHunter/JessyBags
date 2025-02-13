import { useNavigate } from "react-router-dom";
import style from "./CartIcon.module.css";
import PagesRoutes from "../../../assets/PagesRoutes";
import { useEffect, useState } from "react";
import { localStorageRoutes } from "../../../assets/localStorageRoutes";

export function CartIcon (){

    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState(0);

    useEffect(()=>{
        loadCartItems();
    },[])

    // Load Itens from firebase - debugging load from local
    const loadCartItems = () => {
        // localStorage.removeItem(localStorageRoutes.myCart)
        const loadCart = localStorage.getItem(localStorageRoutes.myCart)
        setCartItems(loadCart != null ? JSON.parse(loadCart) : 0)
    }

    return (
        <div className={style.cartContent} onClick={()=>{navigate(PagesRoutes.Cart)}}>
            <div className={style.qtdContent}>{cartItems}</div>
            <div className={style.iconCart}>{ <i class="fa-solid fa-cart-shopping"></i> }</div>
        </div>
    );
}