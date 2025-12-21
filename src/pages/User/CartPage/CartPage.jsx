import style from "./CartPage.module.css"
import { Header } from "../../../components/Header/Header"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { ButtonToBuy } from "../../../components/Buttons/Buttons"
import { Footer } from "../../../components/Footer/Footer"
import { toast, ToastContainer } from "react-toastify"
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout"
import { CardItem } from "../../../components/user/cart_page/CardItem"
import { InsertOnTable, RemoveFromTableWhere, SelectOnTableWhere } from "../../../services/supabase/supabaseActions"
import { GetUser } from "../../../services/supabase/supabaseSiteAction"
import { ConverterParaReal } from "../../../utils/utils"
import { supabase } from "../../../services/supabase/supabaseClient"
import { SuapbaseCallEdgeFunction } from "../../../services/supabase/supabaseEdgeFunctionsCall"
import { InfinitePayPayLoad } from "../../../services/infinitePay/payload"

export function CartPage() {
  
  const navigate = useNavigate()

  const user = GetUser()

  const [payload, setPayload] =  useState(InfinitePayPayLoad)

  // Load cart
  const [itens, setItens] = useState(null)
  useEffect(()=>{
    LoadCart()
  },[])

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
    const order_products = itens.map(item => ({id: item.id, quantity: 1})) // 1 to quantity, on this case is allway one product, fix it late
    // order
    const order = {
      user_id: user.id,
      order_number: payload.order_nsu,
      status: 'recebido',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      total_price: GetTotalPriceWithTax(),
      payment_method: ''
    }
    try {
      const data = await SuapbaseCallEdgeFunction('cartCheckout', [order_products, order])
    }catch (error) {
      console.log(`Error: ${error.message}`)
    }
    // if (payload){
    //   const data = await SuapbaseCallEdgeFunction('swift-action', payload)
    //   if (data){
    //     window.open(data.url, '_self')
    //   }
    // }else {
    //   toast("Algo deu errado, tente novamente.")
    // }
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

  // test to checkout and payment
  const CheckoutPaymenteTest = async () => {
    // add orders to db
    try {
      // step 1 - save the order
      const order = {
        user_id: user.id,
        order_number: payload.order_nsu,
        status: 'recebido',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        total_price: GetTotalPriceWithTax(),
        payment_method: ''
      }
      const data = await InsertOnTable('storeTest_orders', order, ['id'])
      if (data){
        // step 2 - save the products of the order
        for (const item of itens) {
          const order_item = {
            user_id: user.id,
            order_id: data.id,
            product_id: item.id,
            product_name: item.name,
            unit_price: item.price,
            quantity: 1, // FIX HERE LATE, CURRENTLY ONLY SELL ONE ITEM
          }
          try {
            const data = await InsertOnTable('storeTest_order_item', order_item, ['id'])
          }catch (error){
            toast("Algo de errado aconteceu, tente novamente.")
            console.log(`O seguinte erro ocorreu: ${error.message}. Contate o admin do sistema.`)
          }
        }
      }
    }catch (error) {
      toast("Algo de errado aconteceu, tente novamente.")
      console.log(`O seguinte erro ocorreu: ${error.message}. Contate o admin do sistema.`)
    }finally {
      toast("Pedido realizado com sucesso!")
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
              <ButtonToBuy label={'Ir para Checkout'} customStyle={style.btnPay} onClick={()=>{
                createCheckout()
              }} />
            </section>
          </section>
        }
        footer={<Footer />}
      />
  )
}
