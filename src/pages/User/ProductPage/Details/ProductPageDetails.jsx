import { useEffect, useState } from 'react'
import style from './ProductPageDetails.module.css'
import { GetUser, SupabaseCartItem, SupabaseFavoriteItem } from '../../../../services/supabase/supabaseSiteAction'
import { CalculateDiscountWithSalesTags, ConverterParaReal, SanitizePhoneNumber } from '../../../../utils/utils'
import { SuapbaseCallEdgeFunction } from '../../../../services/supabase/supabaseEdgeFunctionsCall'
import { useNavigate } from 'react-router-dom'
import PagesRoutes from '../../../../assets/PagesRoutes'
import { toast, ToastContainer } from 'react-toastify'
import { PopUpWindow } from '../../../../components/Windows/PopUp/PopUpWindow'
import { LoginPopUpWindow } from '../../../../components/Windows/LoginPopUp/LoginPopUpWindow'
import { VerifyShippingOptions } from '../../../../services/frenet/verifyShippingOptions/verifyShippingOptions'
import { ShippintOptionSelector } from '../../CartPage/OptionSelector/ShippintOptionSelector'
import { QuantitySelect } from '../../../../components/Buttons/QuantitySelect'
import { LoadPageIndicator } from '../../../../components/LoadIndicator/LoadPageIndicator'
import { useCachedResource, useCachedRPC } from '../../../../services/reactQuery/useCachedResource'
import { SelectOnTableWhere } from '../../../../services/supabase/supabaseActions'
import { supabase } from '../../../../services/supabase/supabaseClient'

export function ProductPageDetails ({item}){

    // CACHE-CONTROL
    const { data: user } = GetUser()
    const { data: site_opptions } = useCachedResource('home_config', {})
    const { data: product_status, isLoading: product_status_loading } = useCachedRPC('get_user_product_state')
    const toggleFavorite = SupabaseFavoriteItem()
    const toggleCart = SupabaseCartItem()

    // navigate
    const navigate = useNavigate()

    // Variables
    const { price_discount } = CalculateDiscountWithSalesTags(item?.sales_tags, item?.price)
    const [productPrice, setProductPrice] = useState(null) // DEFAULT PRODUCT PRICE
    const [sellerPhone, setSellerPhone] = useState(null)
    const [loading, setLoading] = useState(false)
    const [quantity, setQuantity] = useState(1)
    const [userAddress, setUserAddress] = useState(null)
    const [windows, setWindows] = useState({
        windowShippingOption: true,
        login: false
    })
    const [isOnCart, setIsOnCart] = useState(false)
    const [favorited, setFavorited] = useState(false)
    const [selectedShippingOption, setSelectedShippingOption] = useState(null)
    const [shippingOption, setShippingOption] = useState(null)
    const [loadingHidePanel, setLoadingHidePanel] = useState(true)
    // Additional buttons
    const [extraButtons, setExtraButtons] = useState(null)
    // Outfit/Look bag
    const [outfit, setOutfit] = useState(null)

    /* Use Effects */
    useEffect(()=>{
        if (!productPrice && item) {
            setProductPrice( price_discount || item.price )
        }
    },[item])
    useEffect(()=>{
        if (item && user) {
            LoadUserOutfitBagLook()
        }
    },[item, user])
    useEffect(()=>{
        // Verify if it's favorited or on cart
        if (item && product_status){
            if (product_status.favorites){
                const favoritesSet = new Set(product_status.favorites)
                const isFavorite = favoritesSet.has(item.id)
                setFavorited(isFavorite)
            }
            if (product_status.cart){
                const cartMap = new Map(
                    product_status.cart.map(cart_item => [cart_item.item_id, cart_item.quantity])
                )
                const quantity = cartMap.get(item.id) ?? 0
                setIsOnCart(quantity)
            }
        }
    },[item, product_status, product_status_loading])
    useEffect(()=>{
        // Get buttons and user address
        if (site_opptions && (!sellerPhone || !extraButtons)){
            // Seller phone
            const selle_phone = site_opptions.social_networks.phone.link
            if (selle_phone) setSellerPhone(SanitizePhoneNumber(selle_phone))
            // Buttons
            const btns = site_opptions.additional_buttons
            setExtraButtons(btns)
        }
        // address
        if (user && !userAddress && user?.profile){
            setUserAddress(user.profile.address)
        }
    },[user, site_opptions])
    useEffect(()=>{
        // Shipping fee
        GetShippingOptions()
    }, [userAddress, item, quantity, outfit])
    useEffect(()=>{
        // Close shipping window
        if (userAddress && selectedShippingOption){
            setWindows({...windows, windowShippingOption: false})
        }
    },[userAddress, selectedShippingOption])


    /* FUNCTIONS */
    const Favorite = () => {
        toggleFavorite.mutate({ item_id: item.id, isFavorite: favorited })
    }
    const Cart = async () => {
        const add_remove = isOnCart === 1 ? 0 : 1
        toggleCart.mutate({ item_id: item.id, quantity: add_remove })
    }
    const GetShippingOptions = async () => {
        // Get Shipping option
        if (user && userAddress && item){
            const order_item = outfit ? [...outfit, {id: item.id, quantity: quantity}] : [{id: item.id, quantity: quantity}]
            const shipping_options = await VerifyShippingOptions(order_item, userAddress.cep, 'frenet')
            if (!shipping_options){
                return
            }
            // Set first option as default
            setSelectedShippingOption(null)
            const op = shipping_options.shipping.ShippingSevicesArray[0]
            if (op){
                const firstOption = {
                    carrier: `${op.Carrier} - ${op.ServiceDescription}`,
                    deliveryTime: `${op.OriginalDeliveryTime} ${op.OriginalDeliveryTime == 1 && "Dia" || "Dias"} Útil`,
                    value: parseFloat(op.ShippingPrice)
                }
                setSelectedShippingOption(firstOption)
            }
            setShippingOption(shipping_options)
        }
    }
    const LoadUserOutfitBagLook = async () => {
        if (item && user){
            try {
                const res = await supabase.from('storeTest_outfit_bag').select('*, storeTest_itens(id, name, price, stock, cover_img)').eq('main_item_id', item.id).eq('user_uid', user.id)
                if (res.data) {
                    // format obj
                    const objs = []
                    for (const item of res.data){
                        const { storeTest_itens } = item
                        storeTest_itens.quantity = 1
                        objs.push(storeTest_itens)
                    }
                    // Get total price with outfti bag
                    let total = 0
                    for (const item of objs){
                        total += parseFloat(item.price) 
                    }
                    const final_price = (price_discount + total) || (parseFloat(item.price) + total)
                    setProductPrice( final_price )
                    setOutfit(objs)
                }
            }catch (error){
                console.log('Erro to load outfit bag: ', error.message)

            }
        }
    }
    const createCheckout = async () => {
        // Create a Checkout
        if (user){
            //validate shipping option
            if (!shippingOption) {
                setWindows((prev)=> ({...prev, windowShippingOption: true}))
                toast('Selecione uma opção para entrega.')
                return
            }
            if (!selectedShippingOption && !userAddress){
                toast('Algo de errado com o endereço ou frete, tente novamente.')
                return
            }
            setLoading(true)
            try {
                // body to send: order_products, shipping, cep
                const order_item = outfit ? [...outfit, {id: item.id, quantity: quantity}] : [{id: item.id, quantity: quantity}]
                const data = await SuapbaseCallEdgeFunction('infinitePayCheckOut', {order_products: order_item, shipping: selectedShippingOption, cep: userAddress.cep})
                if (data) window.open(data.checkOutURL.url, '_self')
            }catch (error) {
                toast("Algo deu errado ao gerar Checkout, tente novamente.")
                console.log(`Error: ${error.message}`)
            }finally {
                setLoading(false)
            }
        }else {
            navigate(PagesRoutes.LoginPage)
        }
    }
    const GoToWhatsApp = () => {
        // Redirect to WhatsApp
        const whats_msg = `Olá, sou ${user.user_metadata.displayName}! Gostaria de saber mais sobre *${item?.name}*`
        const url = ` https://wa.me/${SanitizePhoneNumber(sellerPhone)}?text=${encodeURIComponent(whats_msg)} `
        window.open(url, '_blank')
    }
    const GoToInstagram = () => {
        // Redirect to Instagram
        const url = `https://ig.me/m/${extraButtons.instagram_button.handle}`
        window.open(url, '_blank')
    }

    return (
        <div className={style.details}>
            { loading && <LoadPageIndicator iconType={'checkout'} text={'Preparando seu pedido...'} /> }
            <ToastContainer/>
            {/* Name */}
            <h2 className={style.title}>
                {item && item.name || 'Nome do produto'}
                { outfit && <p> + Sacolinha</p> }
            </h2>
            <div className={style.priceDetails}>
                {/* Price */}
                <p className={style.price}>
                    {/* Show old price before discount */}
                    { price_discount !== 0 && <span style={{ textDecoration: 'line-through', fontStyle: 'italic'  }} > {ConverterParaReal(item?.price)} </span> }
                    &nbsp;
                    {/* Show unit price without outfit bag */}
                    { outfit  && <span style={{ textDecoration: 'line-through', fontStyle: 'italic', fontSize: '.7em'  }} > {ConverterParaReal(item?.price)} </span> }
                    &nbsp;
                    {ConverterParaReal( productPrice )}
                </p>
                {/* Sale Off */}
                { item?.sales_tags && item?.sales_tags.map((sale, i) => {
                    return (
                        <p key={`sale_${sale.tag_name}_${i}`} className={style.promo_tag} >
                            <i class="fa-solid fa-tag"></i> &nbsp;
                            {sale.tag_name}, {sale.sales_off}% OFF
                        </p>
                    )
                })}
                <p className={style.installments}> <i class="fa-solid fa-credit-card"></i> Parcele no cartão </p>
            </div>
            {item && <>
                {item.attributes[0].colors.length > 0 &&
                    <div className={style.optionContainer}>
                        <p className={style.optionContainerText}>Cores do Produto</p>
                        <div className={style.colorsContainer}>
                            {item && item.attributes[0].colors.map((color, i) => {
                                return <span key={`_${i}_color`} style={{backgroundColor: `${color.color}`}} className={style.colorBox} title={color.color_name}></span>
                            })}
                        </div>
                    </div>
                }
                {item.attributes[0].size.length > 0 &&
                    <div className={style.optionContainer}>
                        <p className={style.optionContainerText}>Tamanho</p>
                        <div className={style.colorsContainer}>
                            {item && item.attributes[0].size.map((size, i) => {
                                return <span key={`_${i}_size`} className={style.sizeBox}>{size}</span>
                            })}
                        </div>
                    </div>
                }
            </>}
            {parseInt(item?.stock) > 0
                ? <>
                    <div className={style.buttonsContainer}>
                        <QuantitySelect item={item} readQtd={(value)=>{ setQuantity(value) }} />
                        <button className={style.favoriteBtn} onClick={()=> {
                            if (user){
                                Favorite()
                            }else {
                                setWindows((prev)=> ({...prev, login: true}))
                                setLoadingHidePanel(false)
                            }
                        }}>
                            { favorited
                                && <> <i class="fa-solid fa-heart-circle-check"></i> Remover favorito </>
                                || <> <i class="fa-regular fa-heart"></i> Favoritar </>
                            } 
                        </button>
                        <button className={style.favoriteBtn} onClick={()=>{
                            if (user){
                                Cart()
                            }else {
                                setWindows((prev)=> ({...prev, login: true}))
                                setLoadingHidePanel(false)
                            }
                        }}>
                            { isOnCart !== 0
                                && <> <i class="fa-solid fa-bag-shopping"></i> Remover do Carrinho </>
                                || <> <i class="fa-solid fa-plus"></i> Adicionar ao Carrinho </>
                            } 
                        </button>
                        <button className={style.buyBtn} onClick={createCheckout} >
                            { outfit
                                && <p> Comprar Sacolinha </p>
                                || <p> Comprar </p>
                            }
                        </button>
                        
                        {/* Additional btn 1 */}
                        {   user && extraButtons && extraButtons.whatsapp_button.enable === true
                            && <a className={style.additionalBtn} onClick={GoToWhatsApp} > { extraButtons.whatsapp_button.text || 'WhatsApp' } </a>
                        }
                        {/* Additional btn 2 */}
                        {   extraButtons && extraButtons.instagram_button.enable === true
                            && <a className={style.additionalBtn} onClick={GoToInstagram} > { extraButtons.instagram_button.text || 'Instagram' } </a>
                        }

                        {/* Shipping */}
                        { user?.profile?.address && 
                            <button className={style.shippingTaxBtn} onClick={()=>{ setWindows((prev)=> ({...prev, windowShippingOption: true})) }} >
                                <i class="fa-solid fa-truck-fast"></i>
                                {selectedShippingOption
                                    && `${selectedShippingOption.carrier} | ${ConverterParaReal(selectedShippingOption.value)}`
                                    || 'Calcular Frete'
                                }
                            </button>
                        }
                        { (user && !user?.profile?.address ) &&
                            <button className={style.shippingAddressBtn} onClick={()=>{ navigate(PagesRoutes.UserPage) }} >
                                <i class="fa-solid fa-location-dot"></i>
                                <p> Preencha seu endereço para calcular o frete </p>
                            </button>
                        }
                    </div>
                </>
                : <p className={style.outStock}>Sem estoque</p>
            }
            {user ?
                <span style={ loadingHidePanel ? {
                    // style to hidden shipping options panel on loading
                    position: 'absolute',
                    transform: 'TranslateX(200%)',
                    overflow: 'hidden'}
                    : {}
                }>
                    <PopUpWindow
                        customStyle={style.windowShippingOption}
                        title={'Opções de frete'}
                        toggle={windows.windowShippingOption}
                        onClose={()=>{ setWindows((prev)=> ({...prev, windowShippingOption: false})) }}
                    >
                        <div className={style.shippingContentWindow}>
                            {/* <p>Escolha uma opção de envio.</p> */}
                            <ShippintOptionSelector
                                expand={true}
                                customStyle={style.shippingSelector}
                                options={ shippingOption }
                                loadedSelection={ selectedShippingOption }
                                getSelection={(option)=>{
                                    setSelectedShippingOption(option)
                                    // if (selectedShippingOption === null) setWindows((prev)=> ({...prev, windowShippingOption: false}))
                                    setLoadingHidePanel(false)
                                }}
                            />
                        </div>
                    </PopUpWindow>
                </span>
                :
                <span style={ loadingHidePanel ? {
                    // style to hidden shipping options panel on loading
                    position: 'absolute',
                    transform: 'TranslateX(200%)',
                    overflow: 'hidden'}
                    : {}
                }>
                    <PopUpWindow
                        customStyle={style.windowLoginWindow}
                        title={'Acesso a conta'}
                        toggle={windows.login}
                        onClose={()=>{ setWindows((prev)=> ({...prev, login: false})) }}
                    >
                        <LoginPopUpWindow />
                    </PopUpWindow>
                </span>
            }
        </div>
    )
}