import { useNavigate } from "react-router-dom";
import style from "./CartIcon.module.css";
import PagesRoutes from "../../../assets/PagesRoutes";
import { useEffect, useState } from "react";
import { localStorageRoutes } from "../../../assets/localStorageRoutes";
import { VerticalTab } from "../../Tabs/VerticalTab/VerticalTab";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getDatabase, ref, onValue } from "firebase/database";

export function CartIcon (){

    const navigate = useNavigate();

    const [openTab, setOpenTab] = useState(false)
    const [cartItems, setCartItems] = useState(0);
    const [itens, setItens] = useState(null)

    useEffect(()=>{
        loadCartItems();
    },[])

    // Load Itens from firebase - debugging load from local
    const loadCartItems = () => {
        // localStorage.removeItem(localStorageRoutes.myCart)
        const loadCart = localStorage.getItem(localStorageRoutes.myCart)
        setCartItems(loadCart != null ? JSON.parse(loadCart) : 0)
    }

    // load product list
    const auth = getAuth()
    onAuthStateChanged(auth, (getUser) => {
        if (getUser && !itens) {
            const db = getDatabase();
            const userRef = ref(db, `users/${getUser.uid}/cart`)
            onValue(userRef, (snapshot) => {
            if (snapshot.exists()) {
                const data = Object.values(snapshot.val())
                setItens(data)
            }
            })
        }
    })

    return (
        <div className={style.cartContent}>
            <div className={style.qtdContent}>{cartItems}</div>
            <div className={style.iconCart} onClick={()=>{setOpenTab(true)}}>{ <i class="fa-solid fa-cart-shopping"></i> }</div>
            <VerticalTab
                title={"Carrinho"}
                controllerTab={openTab}
                onClick={()=>{setOpenTab(false)}}
                body={
                    <div> {
                        itens ?
                            <ul>
                                {
                                    itens.map((item, i) => {
                                        return <li key={`item_${i}`}>{item.name}</li>
                                    })
                                }
                            </ul>
                        :
                            <p>Adicione produtos ao carrinho</p>
                    } </div>
                }
            />
        </div>
    );
}