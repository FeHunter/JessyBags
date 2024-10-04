import { useNavigate } from "react-router-dom";
import { ButtonToBuy } from "../Buttons/Buttons";
import { ImagesContent } from "../ImagesContent/ImagesContent";
import style from "./ProdcutCard.module.css";
import { localStorageRoutes } from "../../assets/localStorageRoutes";
import PagesRoutes from "../../assets/PagesRoutes";
import { loadFromStorage, storageLoadRoutes } from "../../assets/FBStorage/FirebaseStorageLoad";
import { useEffect, useState } from "react";

export function ProdcutCard ({item}){

    const navigate = useNavigate();

    // local cart
    const AddToCart = async () => {
        // localStorage.removeItem(localStorageRoutes.myCart)
        // Load the cart from localStorage
        const loadCart = localStorage.getItem(localStorageRoutes.myCart) 
            ? JSON.parse(localStorage.getItem(localStorageRoutes.myCart)) 
            : [];
    
        // Check if the product is already in the cart
        const productIndex = loadCart.findIndex(cartItem => (cartItem.id+cartItem.name) === (item.id+item.name));
    
        let updatedCart;
    
        if (productIndex !== -1) {
            // Product is already in the cart, increment the amount by the selected amount
            updatedCart = loadCart.map((item, index) => 
                index === productIndex 
                    ? { ...item, amount: parseInt(item.amount) + 1 } 
                    : item
            );
        } else {
            // Product is not in the cart, add it with the selected amount
            const newProduct = { ...item, amount: 1 };
            updatedCart = [...loadCart, newProduct];
        }
    
        // Update the state and save to localStorage
        localStorage.setItem(localStorageRoutes.myCart, JSON.stringify(updatedCart));
        navigate(PagesRoutes.Cart);
    };

    const goToDetails = () => {
        navigate(`/ProductPage/${item.id}`)
        // reload only on the product page
        if (window.location.pathname.includes("/ProductPage/")) {
            location.reload();
        }
    }

    useEffect(()=>{
        if (!item.imgCoverLink || item.imgCoverLink === ''){
            loadProductImage()
        }
    },[])

    const [proudctCover, setProductCover] = useState(null)
    async function loadProductImage() {
        const coverUrl = `${storageLoadRoutes.productsImages}${item.name+item.id}.png`
        try {
            const urlImgage = await loadFromStorage(coverUrl);
            setProductCover(urlImgage);
        } catch (error) {
            console.error("Error loading default image:", error);
        }
    }

    return (
        <div className={style.prodcutCard}>
            
            <img
                className={style.productImage}
                src={proudctCover ? proudctCover : item.imgCoverLink ? item.imgCoverLink : ""}
                alt={`${item.name}_image`} onClick={goToDetails}
            />
            <div className={style.prodcutInfos}>
                <div className={style.textContent}>
                    <p className={style.productType}>{item.type}</p>
                    <p className={style.productPrice}>${item.price}</p>
                    <p className={style.productName} onClick={goToDetails}>{item.name}</p>
                </div>
                <div className={style.actions}>
                    <ButtonToBuy label={"Buy"} onClick={AddToCart} />
                    <span> <i class="fa-regular fa-heart"></i> </span>
                    <span> <i class="fa-solid fa-cart-plus"></i> </span>
                </div>
            </div>
        </div>
    );
}