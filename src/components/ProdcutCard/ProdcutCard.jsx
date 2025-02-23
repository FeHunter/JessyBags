import { useNavigate } from "react-router-dom";
import { ButtonToBuy } from "../Buttons/Buttons";
import style from "./ProdcutCard.module.css";
import { loadFromStorage, storageLoadRoutes } from "../../assets/FBStorage/FirebaseStorageLoad";
import { useEffect, useState } from "react";
import { getDatabase, ref, get, set, update } from "firebase/database";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { ToastContainer, toast } from "react-toastify";
import PagesRoutes from "../../assets/PagesRoutes";
import { ConverterParaReal } from "../../utils/utils";

export function ProdcutCard({ item }) {
  const navigate = useNavigate();

  // Authentication State
  const [user, setUser] = useState(null);
  const auth = getAuth();

  useEffect(() => {
    onAuthStateChanged(auth, (authUser) => {
      setUser(authUser);
    });
  }, []);

  // Add to Firebase Cart
  const AddToCart = async (rediectPage) => {
    if (!user) {
      toast("Faça login para adicionar itens ao carrinho")
      setTimeout(() => {
        navigate(PagesRoutes.LoginPage)
      }, 1000);
      return;
    }

    try {
      const db = getDatabase();
      const userCartRef = ref(db, `users/${user.uid}/cart`);
      
      // Obter o carrinho atual do usuário
      const cartSnapshot = await get(userCartRef);
      const currentCart = cartSnapshot.exists() ? cartSnapshot.val() : [];

      // Verificar se o produto já está no carrinho
      const productIndex = currentCart.findIndex(cartItem => (cartItem.id + cartItem.name) === (item.id + item.name));

      let updatedCart;

      if (productIndex !== -1) {
        // Produto já está no carrinho, incrementa a quantidade
        updatedCart = currentCart.map((cartItem, index) =>
          index === productIndex
            ? { ...cartItem, amount: cartItem.amount + 1 }
            : cartItem
        );
      } else {
        // Produto ainda não está no carrinho, adiciona ao carrinho
        const newProduct = { ...item, amount: 1 };
        updatedCart = [...currentCart, newProduct];
      }

      // Atualiza o carrinho no Firebase
      await set(userCartRef, updatedCart);

      if (rediectPage){
        navigate("/cart")
      }else {
        window.myGlobalVariable = { updateCart: true }
        toast("Produto adicionado ao carrinho com sucesso!")
      }
    } catch (error) {
      console.error("Erro ao adicionar produto ao carrinho:", error);
      toast("Ocorreu um erro ao adicionar o produto ao carrinho.");
    }
  }

  const goToDetails = () => {
    navigate(`/ProductPage/${item.id}`);
    // Recarregar somente na página do produto
    if (window.location.pathname.includes("/ProductPage/")) {
      location.reload();
    }
  };

  useEffect(() => {
    if (!item.imgCoverLink || item.imgCoverLink === "") {
      loadProductImage();
    }
  }, []);

  const [productCover, setProductCover] = useState(null);

  async function loadProductImage() {
    const coverUrl = `${storageLoadRoutes.productsImages}${item.name + item.id}.png`;
    try {
      const urlImage = await loadFromStorage(coverUrl);
      setProductCover(urlImage);
    } catch (error) {
      console.error("Erro ao carregar a imagem padrão:", error);
    }
  }

  return (
    <div className={style.prodcutCard}>
      <ToastContainer/>
      <div className={style.productImage}>
        <img
          src={productCover ? productCover : item.imgCoverLink ? item.imgCoverLink : ""}
          alt={`${item.name}_image`}
          onClick={goToDetails}
        />
        <p className={style.label}>{item.type}</p>
      </div>
      <div className={style.prodcutInfos}>
        <p className={style.productName} onClick={goToDetails}> {item.name} </p>
        <p className={style.colors}>2 cores</p>
        <p className={style.productPrice}>{ConverterParaReal(item.price)}</p>
        <p className={style.paymentOptions}>
          <span><i class="fa-solid fa-credit-card"></i> </span> 3x de {ConverterParaReal(parseFloat(item.price) / 3)}
        </p>
      </div>
    </div>
  );
}

{/* <div className={style.textContent}>
  <p className={style.productType}>{item.type}</p>
  <p className={style.productPrice}>${item.price}</p>
  <p className={style.productName} onClick={goToDetails}>
    {item.name}
  </p>
</div>
<div className={style.actions}>
  <span>
    <i className="fa-regular fa-heart"></i>
  </span>
  <span onClick={()=>{AddToCart(false)}} >
    <i className="fa-solid fa-cart-plus"></i>
  </span>
</div> */}