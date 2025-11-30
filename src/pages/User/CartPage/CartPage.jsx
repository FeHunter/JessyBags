import style from "./CartPage.module.css"
import { Header } from "../../../components/Header/Header"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { ButtonToBuy } from "../../../components/Buttons/Buttons"
import { Footer } from "../../../components/Footer/Footer"
import { toast, ToastContainer } from "react-toastify"
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout"
import { CardItem } from "../../../components/user/cart_page/CardItem"
import { RemoveFromTableWhere, SelectOnTableWhere } from "../../../services/supabase/supabaseActions"
import { GetUser } from "../../../services/supabase/supabaseSiteAction"
import { ConverterParaReal } from "../../../utils/utils"
import { supabase } from "../../../services/supabase/supabaseClient"

export function CartPage() {
  
  const navigate = useNavigate()

  const user = GetUser()

  const GenerateOrderNSU = () => {
    const user_name = user.user_metadata.displayName.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '_').toUpperCase()
    const timestamp = Date.now().toString(36)
    const random = Math.random().toString(36).substring(2, 10)
    return `${user_name}-${timestamp}${random}`.toUpperCase()
  }

  const [payload, setPayload] =  useState({
    "handle": "lalunebrecho",
    "redirect_url": "https://lalunejessybags.firebaseapp.com/MinhaConta",
    "order_nsu": GenerateOrderNSU(),
    "customer": {
      "name": user.user_metadata.displayName,
      "email": user.user_metadata.email,
      "phone_number": user.phone || '11900000000'
    },
    "items": null
  })

  // Load cart
  const [itens, setItens] = useState(null)
  useEffect(()=>{
    setUserInfoOnPayload()
    LoadCart()
  },[])

  const setUserInfoOnPayload = () => {
    setPayload({...payload, customer: {
      name: user.user_metadata.displayName,
      email: user.user_metadata.email,
      phone_number: user.phone || '11900000000'
    }})
  }

  const LoadCart = async () => {
    const data = await SelectOnTableWhere('storeTest_user_cart', '*, storeTest_itens(*)', 'UID', user.id, false)
    if (data) {
      let productsJson = []
      let products = []
      for (const p of data){
        products.push({...p.storeTest_itens, id_cart: p.id}) // set id_cart to item of user cart table
        productsJson.push({id: p.storeTest_itens.id, quantity: 1})
      }
      setItens(products)
      setPayload({...payload, items: productsJson})
    }
  }

  const RemoveFromCart = async (item_id) => {
    const data = await RemoveFromTableWhere('storeTest_user_cart', 'id', item_id)
    if (data) LoadCart()
  }

  const createCheckout = async () => {
    if (payload.items == null){
      toast.error('Seu carrinho está vazio!')
      return
    }
    console.log(payload)
    try {
      const { data, error } = await supabase.functions.invoke('swift-action', {
        method: 'POST',
        body: payload
      })
      if (data) {
        window.open(data.url, '_blank')
      }
      if (error) console.log(error)
    }catch (error){
      console.log(error.message)
    }
  }

  const GetTotalPriceWithTax = () => {
    if (itens){
      let value = 0
      for (const item of itens){
        value += parseFloat(item.price)
      }
      return value
    }
  }

  const goToDetails = (item_id) => {
    navigate(`/ProductPage/${item_id}`)
    // Recarregar somente na página do produto
    if (window.location.pathname.includes("/ProductPage/")) {
      location.reload()
    }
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
                  itens && itens.map((item, index) => {
                    const imgSrc = "./src/Images/no-image.png"
                    return <CardItem
                      key={`item_card_i:${index}`}
                      item={{...item, img: imgSrc}}
                      onClick={()=>{ goToDetails(item.id) }}
                      itemRemove={()=>{ RemoveFromCart(item.id_cart) }}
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
                  {itens && itens.length > 0 ? (
                    itens.map((item, index) => (
                      <tr key={`table_row_${index}`}>
                        <td style={{ borderBottom: "1px dashed gray" }}>
                          {item.name}
                        </td>
                        <td
                          style={{
                            textAlign: "center",
                            borderBottom: "1px dashed gray",
                          }}
                        >
                          {ConverterParaReal(item.price)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <></>
                  )}
                  <tr>
                    <td>Total</td>
                    <td style={{ textAlign: "center" }}>{ConverterParaReal(GetTotalPriceWithTax())}</td>
                  </tr>
                </tbody>
              </table>
              <ButtonToBuy label={'Ir para Pagamento'} customStyle={style.btnPay} onClick={()=>{
                createCheckout()
              }} />
            </section>
          </section>
        }
        footer={<Footer />}
      />
  )
}
