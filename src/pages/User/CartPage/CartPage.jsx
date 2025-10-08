import style from "./CartPage.module.css"
import { Header } from "../../../components/Header/Header"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { PaymentForm } from "../../../components/Forms/PaymentForm/PaymentForm"
import { AdressForm } from "../../../components/Forms/AdressForm/AdressForm"
import { ButtonToConfirm, ButtonToDelete } from "../../../components/Buttons/Buttons"
import { getDatabase, ref, onValue, set } from "firebase/database"
import { Footer } from "../../../components/Footer/Footer"
import { loadFromStorage, storageLoadRoutes } from "../../../assets/FBStorage/FirebaseStorageLoad"
import { getAuth, onAuthStateChanged } from "firebase/auth"
import { toast, ToastContainer } from "react-toastify"
import { localStorageRoutes } from "../../../assets/localStorageRoutes"
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout"
import { CardItem } from "../../../components/user/cart_page/CardItem"

export function CartPage() {
  
  const navigate = useNavigate()

  // installments
  const [paymentOption, setPaymentOption] = useState('pix')

  const items = [
    {name: 'Item 1', price: 8.49, amount: 1},
    {name: 'Item 2', price: 4.30, amount: 1},
    {name: 'Item 3', price: 3.89, amount: 1}
  ]

  const GetTotalPriceWithTax = () => {
    let value = 0
    for (const item of items){
      value += parseFloat(item.price)
    }
    return value
  }

  return (
    <DefaultPageLayout
        header={<Header />}
        container={
          <section className={style.CartPage}>
            <ToastContainer/>
            <section className={style.sectionContentCart}>
              <p className={style.contentTitle}>
                <i className="fa-solid fa-cart-shopping"></i> Carrinho:{" "}
              </p>
              <div className={style.productList}>
                {
                  items.map((item, index) => {
                    const imgSrc = "./src/Images/no-image.png"
                    return <CardItem
                      key={`item_card_i:${index}`}
                      item={{...item, img: imgSrc}}
                      // getItem={(item) => {
                      //   changeAmount(item, item.amount)
                      // }}
                      // itemRemove={(item)=>{
                      //   removeFromCart(item)
                      // }}
                    />
                  })
                }
              </div>
            </section>
            
            <section className={style.orderResume}>
              <table className={style.orderResumeTable}>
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
                    <td style={{ textAlign: "center" }}>${GetTotalPriceWithTax()}</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section className={style.paymentOption}>
              <label htmlFor="paymentOption">Forma de Pagamento</label>
              <select name="paymentOption" id="paymentOption" className={style.InputPaymentOption} onChange={(e) => { setPaymentOption(e.target.value) }} >
                <option value="pix">Pix</option>
                <option value="creditcard">Cartão de Crédito</option>
                <option value="debitcard">Cartão de Débito</option>
              </select>
              {paymentOption === 'creditcard' &&
                <select name="installments" id="installments" className={style.InputPaymentOption} >
                  <option value="2x">2x R$ {GetTotalPriceWithTax() / 2} sem juros</option>
                  <option value="3x">3x R$ {GetTotalPriceWithTax() / 3} sem juros</option>
                  <option value="4x">4x R$ {GetTotalPriceWithTax() / 4} sem juros</option>
                </select>
              }
              <ButtonToConfirm icon={"Confirmar pedido"} />
            </section>
            
          </section>
        }
        footer={<Footer />}
      />
  )
}
