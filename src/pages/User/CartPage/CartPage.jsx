import style from "./CartPage.module.css";
import { Header } from "../../../components/Header/Header";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { PaymentForm } from "../../../components/Forms/PaymentForm/PaymentForm";
import { AdressForm } from "../../../components/Forms/AdressForm/AdressForm";
import { ButtonToConfirm, ButtonToDelete } from "../../../components/Buttons/Buttons";
import { getDatabase, ref, onValue, set } from "firebase/database";
import { Footer } from "../../../components/Footer/Footer";
import { loadFromStorage, storageLoadRoutes } from "../../../assets/FBStorage/FirebaseStorageLoad";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { toast, ToastContainer } from "react-toastify";
import { localStorageRoutes } from "../../../assets/localStorageRoutes";
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout";
import { CardItem } from "../../../components/user/cart_page/CardItem";

export function CartPage() {
  const navigate = useNavigate(); // Navegação do site
  const [items, setItems] = useState([]);
  const [totalValue, setTotalValue] = useState(0);
  const [imageLinks, setImageLinks] = useState({}); // Estado para armazenar links de imagens
  const DELIVERYFEE = 25;

  // Login com Google
  const [user, setUser] = useState(null);
  const auth = getAuth();

  useEffect(() => {
    onAuthStateChanged(auth, (getUser) => {
      if (getUser && !user) {
        setUser(getUser);
        loadCartItems(getUser.uid);
      } else {
        console.log("Erro: login falhou");
      }
    });
  }, []);

  // Verificação de formulários
  const [paymentForm, setPaymentForm] = useState(false);
  const [adressForm, setAdressForm] = useState(false);

  // calcular valor total do carrinho
  useEffect(() => {
    getTotalValue();
  }, [items]);

  // Carregar imagens dos produtos quando os itens mudarem
  useEffect(() => {
    items.forEach((item) => {
      if (!item.imgCoverLink || item.imgCoverLink === "") {
        loadProductImage(item);
      }
    });
  }, [items]);

  // atualizar tamanho do carrinho
  useEffect(()=>{
    updateCartSize()
  },[items])
  const updateCartSize = () => {
    localStorage.setItem(localStorageRoutes.myCart, JSON.stringify(items ? items.length : 0))
  }

  // Função para carregar os itens do carrinho do Firebase
  const loadCartItems = (uid) => {
    const db = getDatabase();
    const userRef = ref(db, `users/${uid}/cart`);

    onValue(userRef, (snapshot) => {
      if (snapshot.exists()) {
        setItems(snapshot.val() || []);
      } else {
        setItems([]);
        console.log("Nenhum dado encontrado no carrinho.");
      }
    });
  };

  async function loadProductImage(item) {
    const coverUrl = `${storageLoadRoutes.productsImages}${item.name + item.id}.png`;
    try {
      const url = await loadFromStorage(coverUrl);
      setImageLinks((prevLinks) => ({ ...prevLinks, [item.id]: url })); // Salva a URL da imagem
    } catch (error) {
      setImageLinks((prevLinks) => ({
        ...prevLinks,
        [item.id]: "./src/Images/no-image.png",
      })); // Imagem padrão
    }
  }

  const getTotalValue = () => {
    let count = 0;
    if (items != null) {
      for (let i = 0; i < items.length; i++) {
        count += parseFloat(items[i].price * items[i].amount);
      }
    }
    setTotalValue(count);
  };

  const changeAmount = async (itemToChange, newAmount) => {
    if (newAmount >= 1) {
      const index = items.findIndex(
        (item) => item.id + item.name === itemToChange.id + itemToChange.name
      );
      let update = [...items];
      update[index].amount = parseInt(newAmount);

      if (user) {
        const db = getDatabase();
        const userRef = ref(db, `users/${user.uid}/cart`);
        await set(userRef, update);
      }

      setItems(update);
    } else {
      alert("Quantidade inválida, deve ser pelo menos 1."); // Substituir por toastContainer notify
    }
  };

  const removeFromCart = async (itemToRemove) => {
    const index = items.findIndex(
      (item) => item.id + item.name === itemToRemove.id + itemToRemove.name
    );
    let updateItems = [...items];
    updateItems.splice(index, 1);

    if (user) {
      const db = getDatabase();
      const userRef = ref(db, `users/${user.uid}/cart`);
      await set(userRef, updateItems);
    }

    setItems(updateItems);
  };

  const saveData = async () => {
    if (!user) {
      toast("Você precisa estar autenticado para salvar dados.")
      return;
    }

    try {
      const db = getDatabase();
      const userRef = ref(db, `users/${user.uid}/cart`);
      await set(userRef, items);
      // toast("Dados salvos com sucesso!");
    } catch (error) {
      console.error("Erro ao salvar dados:", error);
      toast("Ocorreu um erro ao salvar os dados.");
    }
  };

  return (
    <DefaultPageLayout
        header={<Header />}
        container={
          <section className={style.CartPage}>
            <ToastContainer/>
            <section className={style.sectionContentCart}>
              <p className={style.contentTitle}>
                <i className="fa-solid fa-cart-shopping"></i> Carrinho:{" "}
                {user && user.displayName}
              </p>
              <div
                style={{
                  display: 'flex', flexDirection: 'column',
                  width: '80%'
                }}
              >
                <CardItem />
                <CardItem />
              </div>
              <table className={style.tableCart}>
                <thead>
                  <tr>
                    <th>Remover</th>
                    <th></th>
                    <th style={{ textAlign: "left", paddingLeft: "1%" }}>Produto</th>
                    <th>Preço</th>
                    <th title="Quantidade">QTD</th>
                    <th>Valor Total</th>
                  </tr>
                </thead>
                <tbody>
                  {items && items.length > 0 ? (
                    items.map((item, index) => {
                      const imgSrc =
                        imageLinks[item.id] ||
                        item.imgCoverLink ||
                        "./src/Images/no-image.png";
                      return (
                        <tr key={`tr_item_${index}`} className={style.tableRow}>
                          <td>
                            <ButtonToDelete onClick={() => removeFromCart(item)} />
                          </td>
                          <td>
                            <img
                              src={imgSrc}
                              alt={`${index}_${item.name}_image`}
                              title={`${item.name}`}
                              style={{ width: "50px", height: "50px" }}
                            />
                          </td>
                          <td style={{ paddingLeft: "1%" }}>{item.name}</td>
                          <td>${item.price}</td>
                          <td>
                            <input
                              style={{ width: "50%", textAlign: "center" }}
                              type="number"
                              min="1"
                              value={item.amount}
                              onChange={(e) => changeAmount(item, e.target.value)}
                            />
                          </td>
                          <td>${parseFloat(item.price) * parseFloat(item.amount)}</td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="6">Carrinho Vazio</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>

            <section className={style.sectionContentPaymentForm}>
              <PaymentForm />
            </section>

            <section className={style.sectionContentAdressForm}>
              <AdressForm />
            </section>

            <section className={style.sectionContentOrderResume}>
              <table className={style.OrderResumeTable}>
                <thead style={{ textAlign: "left" }}>
                  <tr>
                    <th>Produto</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {items && items.length > 0 ? (
                    items.map((item, index) => (
                      <tr key={`table_row_${index}`}>
                        <td style={{ borderBottom: "1px dashed gray" }}>
                          {item.name} x {item.amount}
                        </td>
                        <td
                          style={{
                            textAlign: "center",
                            borderBottom: "1px dashed gray",
                          }}
                        >
                          ${item.price * item.amount}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <></>
                  )}
                  <tr>
                    <td>Total</td>
                    <td style={{ textAlign: "center" }}>${totalValue}</td>
                  </tr>
                </tbody>
              </table>
              <ButtonToConfirm icon={"Confirmar pedido"} onClick={saveData} />
            </section>
          </section>
        }
        footer={<Footer />}
      />
  );
}
