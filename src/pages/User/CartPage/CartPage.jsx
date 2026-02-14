import style from "./CartPage.module.css"
import { Header } from "../../../components/Header/Header"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { ButtonToBuy, ButtonToConfirm } from "../../../components/Buttons/Buttons"
import { Footer } from "../../../components/Footer/Footer"
import { toast, ToastContainer } from "react-toastify"
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout"
import { CardItem } from "../../../components/user/cart_page/CardItem"
import { SelectOnTableWhere } from "../../../services/supabase/supabaseActions"
import { GetUser, SupabaseCartItem, SupabaseCartItemQuantity } from "../../../services/supabase/supabaseSiteAction"
import { ConverterParaReal } from "../../../utils/utils"
import { SuapbaseCallEdgeFunction } from "../../../services/supabase/supabaseEdgeFunctionsCall"
import PagesRoutes from "../../../assets/PagesRoutes"
import { ShippintOptionSelector } from "./OptionSelector/ShippintOptionSelector"
import { VerifyShippingOptions } from "../../../services/frenet/verifyShippingOptions/verifyShippingOptions"
import { LoadPageIndicator } from "../../../components/LoadIndicator/LoadPageIndicator"

export function CartPage() {
  
  /* VARIABLES */
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const user = GetUser()
  const [itens, setItens] = useState(null)
  const [totalPriceUI, setTotalPriceUI] = useState(0)
  const [selectedShippingOption, setSelectedShippingOption] = useState(null)
  const [shippingSevices, setShippingSevices] = useState(null)
  const [recalculateShipping, setRecalculateShipping] = useState(false)
  const [userInfoValidated, setUserInfoValidated] = useState(null)

  /* USE EFFECTS */
  useEffect(()=>{
    LoadCart()
  },[])
  useEffect(()=>{
    // Load user information as address and profile
    if (user && !userInfoValidated) LoadData()
  },[user])
  useEffect(()=>{
    // Get shipping options to first time and update first selection
    if (itens && itens.length > 0) {
      if (!shippingSevices) {
        VerifyShippingFee()
        return
      }
      if (!selectedShippingOption) VerifyShippingFee()
    }
  }, [itens, userInfoValidated, selectedShippingOption, totalPriceUI])
  useEffect(()=>{
    // Gets upadates only from quantity changes
    if (recalculateShipping){
      VerifyShippingFee()
      setRecalculateShipping(false)
    }
  },[recalculateShipping])
  useEffect(()=>{
    GetTotalPriceUI()
  }, [itens, userInfoValidated, selectedShippingOption])


  /* FUNCTIONS */
  const LoadData = async () => {
    const data = await SelectOnTableWhere('storeTest_user', '*', 'user_uid', user.id)
    if (data && (data.profile && data.address)) setUserInfoValidated(data)
  }
  const LoadCart = async () => {
    const data = await SelectOnTableWhere('storeTest_user_cart', '*, storeTest_itens(*)', 'user_uid', user.id, false)
    if (data) {
      let productsJson = []
      let products = []
      for (const p of data){
        products.push({...p.storeTest_itens, id_cart: p.id, quantity: p.quantity}) // set id_cart to item of user cart table
        productsJson.push({id: p.storeTest_itens.id, quantity: p.quantity})
      }
      setItens(products)
    }
  }

  // Verify shipping fee
  const VerifyShippingFee = async () =>{
    if (itens && itens.length > 0 && userInfoValidated){
      try {
        const order_products = itens.map(item => ({id: item.id, quantity: item.quantity}))
        const shipping_options = await VerifyShippingOptions(order_products, userInfoValidated.address.cep, "frenet")
        if (!shipping_options) return
        if (shipping_options) {
          // setSelectedShippingOption(null)
          setShippingSevices(shipping_options)
          // Set first option as default
          const op = shipping_options.shipping.ShippingSevicesArray[0] // first option
          if (op){
              const firstOption = {
                  carrier: `${op.Carrier} - ${op.ServiceDescription}`,
                  deliveryTime: `${op.OriginalDeliveryTime} ${op.OriginalDeliveryTime == 1 && "Dia" || "Dias"} Útil`,
                  value: parseFloat(op.ShippingPrice)
              }
              setSelectedShippingOption(firstOption)
          }
        }
      }catch (err){
        console.log(err.message)
      }
    }
  }

  const UpdateSelectedQuantity = async (id, qtd) => {
    // Update item value
    const item_index = itens.findIndex((item) => item.id === id)
    const upt_itens = itens
    upt_itens[item_index].quantity = qtd
    setItens(upt_itens)
    setRecalculateShipping(true)
    // call others functions
    GetTotalPriceUI()
    await SupabaseCartItemQuantity(id, qtd) // Update on serve
  }

  const RemoveFromCart = async (item_id) => {
    await SupabaseCartItem(item_id, 0)
    LoadCart()
    await VerifyShippingFee()
  }

  const createCheckout = async () => {
    // Not the final validation, only to UI
    const stock_validation = ValidateStockQuantity(itens)
    if (!stock_validation){
      toast("Produtos indisponíveis no carrinho, remova-os para continuar.")
      return
    }

    if (itens.length > 0 && selectedShippingOption.carrier !== '' && selectedShippingOption.value >= 0){
      setLoading(true)
      const order_products = itens.map(item => ({id: item.id, quantity: item.quantity}))
      try {
        // send the arary with products, and text with shipping informations
        const data = await SuapbaseCallEdgeFunction('infinitePayCheckOut', {order_products: order_products, shipping: selectedShippingOption, cep: userInfoValidated.address.cep})
        if (data.checkOutURL) {
          window.open(data.checkOutURL.url, '_self')
        }else {
          console.log(data)
          toast("Algo deu errado ao gerar Checkout, tente novamente.")
        }
      }catch (error) {
        toast("Algo deu errado ao gerar Checkout, tente novamente.")
        console.log(`Error: ${error.message}`)
      }finally {
        setLoading(false)
      }
    }else {
      toast("Adicione produtos ao carrinho para continuar ou verifique o frete.")
    }
  }

  const ValidateStockQuantity = (products = []) => {
    // Not the final validation, only to UI
    for (const p of products){
      if (parseFloat(p.stock) < 1) return false
    }
    return true
  }

  const GetTotalPriceUI = () => {
    if (itens && itens.length > 0){
      let value = 0
      for (const item of itens){
        value += ( parseFloat(item.price) * parseInt(item.quantity))
      }
      // calculete shipping
      value += parseFloat(selectedShippingOption?.value || 0)
      setTotalPriceUI(parseFloat(value).toFixed(2))
    }else {
      setTotalPriceUI(0)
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
          loading ?
            <LoadPageIndicator iconType={'checkout'} text={'Carregando pedido...'} />
          :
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
                      onClick={()=>{ if (parseInt(item.stock) >= 1) goToDetails(item.id) }}
                      itemRemove={()=>{ RemoveFromCart(item.id) }}
                      readQtd={(qtd) => { UpdateSelectedQuantity(item.id, qtd) }}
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
                          {item.name} x {item.quantity}
                        </td>
                        <td
                          style={{
                            textAlign: "center",
                            borderBottom: "1px dashed gray",
                          }}
                        >
                          {ConverterParaReal(item.price * item.quantity)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <></>
                  )}
                  <tr>
                    <td>Frete</td>
                    <td style={{ textAlign: "center" }}>
                      {(selectedShippingOption) && ConverterParaReal(parseFloat(selectedShippingOption?.value) || 0 )}
                    </td>
                  </tr>
                  <tr>
                    <td>Total</td>
                    <td style={{ textAlign: "center" }}>{ConverterParaReal(totalPriceUI)}</td>
                  </tr>
                </tbody>
              </table>
              {/* Shipping options */}
              {(itens && itens.length > 0)
                && <ShippintOptionSelector
                    customStyle={style.shippingSelector}
                    options={ shippingSevices }
                    loadedSelection={ selectedShippingOption }
                    getSelection={(option)=>{
                      setSelectedShippingOption(option)
                    }}
                  />              }
              {/* Validate user informations to paymente */}
              {!userInfoValidated ?
                <div className={style.validateInfoContainer}>
                  <p className={style.validateInfoText}>Complete suas informações para seguir com suas compras.</p>
                  <p> <i class="fa-solid fa-id-badge"></i> Informações de contato </p>
                  <p> <i class="fa-solid fa-location-dot"></i> Endereço para entrega </p>
                  <ButtonToConfirm icon={'Preencher dados'} onClick={()=>{ navigate(PagesRoutes.UserPage) }} />
                </div>
                :
                  <>
                  {(itens && itens.length > 0) &&
                    <ButtonToBuy
                      label={'Ir para Checkout'}
                      customStyle={style.btnPay}
                      onClick={()=>{ createCheckout() }}
                    />
                    ||
                    <p>Carrinho vazio</p>
                  }
                  </>
              }
              
            </section>
          </section>
        }
        footer={<Footer />}
      />
  )
}
