import style from "./CartPage.module.css"
import { Header } from "../../../components/Header/Header"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { ButtonToBuy } from "../../../components/Buttons/Buttons"
import { Footer } from "../../../components/Footer/Footer"
import { toast, ToastContainer } from "react-toastify"
import { localStorageRoutes } from "../../../assets/localStorageRoutes"
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout"
import { CardItem } from "../../../components/user/cart_page/CardItem"
import { SelectOnTableWhere } from "../../../services/supabase/supabaseActions"
import { GetUser } from "../../../services/supabase/supabaseSiteAction"
import { ConverterParaReal } from "../../../utils/utils"
import { supabase } from "../../../services/supabase/supabaseClient"

export function CartPage() {
  
  const navigate = useNavigate()

  const user = GetUser()

  const json_payload = {
    "handle": "lalunebrecho",
    "redirect_url": "https://lalunejessybags.firebaseapp.com/MinhaConta",
    "order_nsu": "123456",
    "customer": {
      "name": "João Silva",
      "email": "joao@email.com",
      "phone_number": "+5511999887766"
    },
    "address": {
      "cep": "12345678",
      "number": "123",
      "complement": "Apto 45"
    },
    "items": []
  }

  // Load cart
  const [itensJson, setItensJson] = useState(null)
  const [itens, setItens] = useState(null)
  useEffect(()=>{ LoadCart() },[])
  const LoadCart = async () => {
    const data = await SelectOnTableWhere('storeTest_user_cart', '*, storeTest_itens(*)', 'UID', user.id, false)
    if (data) {
      let products = []
      for (const p of data){
        products.push(p.storeTest_itens)
      }
      setItens(products)
    }
  }

  useEffect(()=>{ if(itens)ItensToJson() }, [itens])
  const ItensToJson = () => {
    if (itens){
      let itensJson = []
      for (const i of itens){
        const item = {
          quantity: 1,
          name: i.name,
          icon: i.cover_img,
          description: GetChar(removeEmojis(i.about), 50),
          price: ReaisParaCentavos(i.price),
        }
        itensJson.push(item)
      }
      setItensJson(itensJson)
    }
  }
  const createCheckout = async (items) => {
    // Test, mock itens
    try {
      const edge_fuction = "https://jrxdgxvgbwkzclwryzmn.supabase.co/functions/v1/swift-action"
      const { data, error } = await supabase.functions.invoke('swift-action', {
        method: 'POST',
        body: {
          items: [
            {id: 24, quantity: 1},
            {id: 30, quantity: 1},
          ]
        }
      })
      if (data) console.log(data)
      if (error) console.log(error)
    }catch (error){
      console.log(error.message)
    }
  }
  const ReaisParaCentavos = (valorEmReais) => {
    const valor = parseFloat(valorEmReais.toString().replace('%20/g', '+'))
    return Math.round(valor * 100)
  }
  const GetChar = (item, size) => {
    if (!item) return '...'
    const str = String(item)
    const sliced = [...str].slice(0, size).join('')
    return sliced + (str.length > size ? '...' : '')
  }
  const removeEmojis = str => {
    if (!str) return ''
    return str.replace(
      /([\u2700-\u27BF]|[\uE000-\uF8FF]|[\uD83C-\uDBFF][\uDC00-\uDFFF]|\u24C2|\uD83D[\uDC00-\uDE4F]|\uD83D[\uDE80-\uDEFF])/g,
      ''
    )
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
            </section>
            
            <section className={style.btnToPay}>
              <ButtonToBuy label={'Ir para Pagamento'} customStyle={style.btnPay} onClick={()=>{
                // window.open(paymentLink, '_blank')
                createCheckout()
              }} />
            </section>

          </section>
        }
        footer={<Footer />}
      />
  )
}
