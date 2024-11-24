import { useNavigate } from "react-router-dom";
import { ButtonToBuy } from "../Buttons/Buttons";
import style from "./ProdcutCard.module.css";
import { loadFromStorage, storageLoadRoutes } from "../../assets/FBStorage/FirebaseStorageLoad";
import { useEffect, useState } from "react";
import { getDatabase, ref, get, set, update } from "firebase/database";
import { getAuth, onAuthStateChanged } from "firebase/auth";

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
  const AddToCart = async () => {
    if (!user) {
      alert("Você precisa estar autenticado para adicionar itens ao carrinho.");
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

    //   alert("Produto adicionado ao carrinho com sucesso!");
      navigate("/cart");
    } catch (error) {
      console.error("Erro ao adicionar produto ao carrinho:", error);
    //   alert("Ocorreu um erro ao adicionar o produto ao carrinho.");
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
      <img
        className={style.productImage}
        src={productCover ? productCover : item.imgCoverLink ? item.imgCoverLink : ""}
        alt={`${item.name}_image`}
        onClick={goToDetails}
      />
      <div className={style.prodcutInfos}>
        <div className={style.textContent}>
          <p className={style.productType}>{item.type}</p>
          <p className={style.productPrice}>${item.price}</p>
          <p className={style.productName} onClick={goToDetails}>
            {item.name}
          </p>
        </div>
        <div className={style.actions}>
          <ButtonToBuy label={"Buy"} onClick={AddToCart} />
          <span>
            <i className="fa-regular fa-heart"></i>
          </span>
          <span>
            <i className="fa-solid fa-cart-plus"></i>
          </span>
        </div>
      </div>
    </div>
  );
}
