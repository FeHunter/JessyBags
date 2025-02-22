import { useNavigate } from "react-router-dom";
import style from "./CartIcon.module.css";
import PagesRoutes from "../../../assets/PagesRoutes";
import { useEffect, useState } from "react";
import { localStorageRoutes } from "../../../assets/localStorageRoutes";
import { VerticalTab } from "../../Tabs/VerticalTab/VerticalTab";
import { CardItem } from "../../user/cart_page/CardItem";

// firebase
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getDatabase, ref, onValue, set } from "firebase/database";
import { loadFromStorage, storageLoadRoutes } from "../../../assets/FBStorage/FirebaseStorageLoad";
import { ConverterParaReal } from "../../../utils/utils";


export function CartIcon (){

    const navigate = useNavigate();

    const [openTab, setOpenTab] = useState(false)
    const [cartitens, setCartitens] = useState(0)
    const [itens, setItens] = useState(null)
    const [totalValue, setTotalValue] = useState(0)
    const [imageLinks, setImageLinks] = useState({})

    useEffect(()=>{
        loadCartitens()
    },[])

    // Load Itens from firebase - debugging load from local
    const loadCartitens = () => {
        // localStorage.removeItem(localStorageRoutes.myCart)
        const loadCart = localStorage.getItem(localStorageRoutes.myCart)
        setCartitens(loadCart != null ? JSON.parse(loadCart) : 0)
    }

    // calcular valor total do carrinho
    useEffect(() => {
        getTotalValue()
    }, [itens])

    // load product list
    const auth = getAuth()
    const [user, setUser] = useState(null)
    onAuthStateChanged(auth, (getUser) => {
        if (getUser && !user) setUser(getUser)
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

    // Carregar Imagens dos produtos
    useEffect(() => {
        if (itens){
            itens.forEach((item) => {
                if (!item.imgCoverLink || item.imgCoverLink === "") {
                    loadProductImage(item);
                }
            })
        }
    }, [itens])
    async function loadProductImage(item) {
        const coverUrl = `${storageLoadRoutes.productsImages}${item.name + item.id}.png`;
        try {
          const url = await loadFromStorage(coverUrl);
          setImageLinks((prevLinks) => ({ ...prevLinks, [item.id]: url })); // Salva a URL da imagem
        } catch (error) {
          setImageLinks((prevLinks) => ({
            ...prevLinks, [item.id]: "./src/Images/no-image.png",
          }))
        }
    }

    const changeAmount = async (itemToChange, newAmount) => {
        if (newAmount >= 1) {
          const index = itens.findIndex(
            (item) => item.id + item.name === itemToChange.id + itemToChange.name
          )
          let update = [...itens]
          update[index].amount = parseInt(newAmount)
    
          if (user) {
            const db = getDatabase()
            const userRef = ref(db, `users/${user.uid}/cart`)
            await set(userRef, update)
          }
    
          setItens(update)
        }
    }

    const removeFromCart = async (itemToRemove) => {
    const index = itens.findIndex(
        (item) => item.id + item.name === itemToRemove.id + itemToRemove.name
    )
    let updateitens = [...itens]
    updateitens.splice(index, 1)

    if (user) {
        const db = getDatabase()
        const userRef = ref(db, `users/${user.uid}/cart`)
        await set(userRef, updateitens)
    }

    setItens(updateitens)
    }

    const getTotalValue = () => {
        let count = 0
        if (itens != null) {
            for (let i = 0; i < itens.length; i++) {
            count += parseFloat(itens[i].price * itens[i].amount)
            }
        }
        setTotalValue(count)
    }

    return (
        <div className={style.cartContent}>
            <div className={style.qtdContent}>{cartitens}</div>
            <div className={style.iconCart} onClick={()=>{setOpenTab(true)}}>{ <i class="fa-solid fa-cart-shopping"></i> }</div>
            <VerticalTab
                title={"Carrinho"}
                controllerTab={openTab}
                onClick={()=>{setOpenTab(false)}}
                body={
                    <section className={style.cartItensContainer}>
                        <div className={style.cartItensList}>
                            { itens ?
                                itens.map((item, index) => {
                                const imgSrc = imageLinks[item.id] || item.imgCoverLink || "./src/Images/no-image.png";
                                return <CardItem
                                    key={`item_card_i:${index}`}
                                    item={{...item, img: imgSrc}}
                                    getItem={(item) => {
                                        changeAmount(item, item.amount)
                                    }}
                                    itemRemove={(item)=>{
                                        removeFromCart(item)
                                    }}
                                />
                                })
                            :
                                <p>Adicione produtos ao carrinho</p>
                            }
                        </div>
                        <div className={style.cartItensButton}>
                            <div className={style.cartTotalValue}>
                                <p>Total</p>
                                <p className={style.totalValue}>{ConverterParaReal(totalValue)}</p>
                            </div>
                            <button className={style.button}>Próxima Etapa</button>
                        </div>
                    </section>
                }
            />
        </div>
    );
}