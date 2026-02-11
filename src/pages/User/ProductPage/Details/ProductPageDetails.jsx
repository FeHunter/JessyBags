import { useEffect, useState } from 'react'
import style from './ProductPageDetails.module.css'
import { GetUser, SupabaseCartItem, SupabaseFavoriteItem, VerifyFavoritedItem, VerifyOnCartItem } from '../../../../services/supabase/supabaseSiteAction'
import { GetUserAddress, SelectOnTableWhere } from '../../../../services/supabase/supabaseActions'
import { ConverterParaReal } from '../../../../utils/utils'
import { SuapbaseCallEdgeFunction } from '../../../../services/supabase/supabaseEdgeFunctionsCall'
import { useNavigate } from 'react-router-dom'
import PagesRoutes from '../../../../assets/PagesRoutes'
import { toast, ToastContainer } from 'react-toastify'
import { PopUpWindow } from '../../../../components/Windows/PopUp/PopUpWindow'
import { VerifyShippingOptions } from '../../../../services/frenet/verifyShippingOptions/verifyShippingOptions'
import { ShippintOptionSelector } from '../../CartPage/OptionSelector/ShippintOptionSelector'
import { QuantitySelect } from '../../../../components/Buttons/QuantitySelect'
import { LoadPageIndicator } from '../../../../components/LoadIndicator/LoadPageIndicator'

export function ProductPageDetails ({item}){

    // navigate
    const navigate = useNavigate()

    // Variables
    const user = GetUser()
    const [loading, setLoading] = useState(false)
    const [quantity, setQuantity] = useState(1)
    const [userAddress, setUserAddress] = useState(null)
    const [windows, setWindows] = useState({
        windowShippingOption: true
    })
    const [dmButton, setDmButton] = useState(null)
    const [isOnCart, setIsOnCart] = useState(false)
    const [isFavorited, setIsFavorited] = useState(false)
    const [selectedShippingOption, setSelectedShippingOption] = useState(null)
    const [shippingOption, setShippingOption] = useState(null)
    const [loadingHidePanel, setLoadingHidePanel] = useState(true)

    /* Use Effects */
    useEffect(()=>{
        LoadDataOnDB()
        GetUserAddress()
    },[])
    useEffect(()=>{
        if (item) {
            VerifyOnCard()
        }
    }, [item])
    useEffect(()=>{
        if (user && !userAddress) LoadUserAddress()
        if (user) FirstCheckFavorited()
    },[user])
    useEffect(()=>{
        GetShippingOptions()
    }, [userAddress, item])

    useEffect(()=>{
        if (userAddress && selectedShippingOption){
            setWindows({...windows, windowShippingOption: false})
        }
    },[userAddress, selectedShippingOption])


    /* FUNCTIONS */
    const UserOn = () => {
        if (user && item) return true
        else return false
    }

    // Favorite
    const FirstCheckFavorited = async () => {
        if (UserOn()){
            const data = await VerifyFavoritedItem(item.id)
            setIsFavorited(data)
        }
    }
    const EF_FavoriteItem = async () => {
        if (UserOn()){
            const data = await SupabaseFavoriteItem(item.id)
            setIsFavorited(data)
        }
    }

    // Add to Cart
    const VerifyOnCard = async () => {
        if (UserOn()){
            const data = await VerifyOnCartItem(item.id)
            setIsOnCart(data)
        }
    }
    const Cart = async () => {
        if (UserOn()){
            const data = await SupabaseCartItem(item.id, quantity) // Fix to user quantity choosen
            setIsOnCart(data)
        }
    }

    // Get user address
    const LoadUserAddress = async () => {
        if (user){
            setWindows({...windows, windowShippingOption: true})
            const data = await GetUserAddress(user.id)
            if (data) {
                setUserAddress(data)
            }
        }
    }

    // Get Shipping option
    const GetShippingOptions = async () => {
        if (user && userAddress && item){
            const order_item = [{id: item.id, quantity: quantity}]
            const shipping_options = await VerifyShippingOptions(order_item, userAddress.cep, 'frenet')
            if (!shipping_options){
                // setTimeout(() => {
                //     GetShippingOptions()
                // }, 1000);
                return
            }
            // Set first option as default
            const op = shipping_options[0]
            if (op){
                const firstOption = {
                    carrier: `${op.Carrier} - ${op.ServiceDescription}`,
                    deliveryTime: `${op.OriginalDeliveryTime} ${op.OriginalDeliveryTime == 1 && "Dia" || "Dias"} Útil`,
                    value: parseFloat(op.ShippingPrice)
                }
                if (!selectedShippingOption) setSelectedShippingOption(firstOption)
            }
            setShippingOption(shipping_options)
        }
    }

    // Create a Checkout
    const createCheckout = async () => {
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
                const order_item = [{id: item.id, quantity: quantity}]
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

    // Get DM Button option
    const LoadDataOnDB = async () => {
        try {
            const data = await SelectOnTableWhere('storeTest_site_options', 'sales_options', '', '', true)
            if (data) {
                const btn = JSON.parse(data.sales_options)
                setDmButton(btn.dm_button)
            }
        }catch (error) {
            console.log(`error: ${error.message}`)
        }
    }

    return (
        <div className={style.details}>
            { loading && <LoadPageIndicator iconType={'checkout'} text={'Preparando seu pedido...'} /> }
            <ToastContainer/>
            <h2 className={style.title}>{item && item.name || 'Nome do produto'}</h2>
            <div className={style.priceDetails}>
                <p className={style.price}>{ConverterParaReal(item && item.price || 0)}</p>
                <p className={style.installments}> <i class="fa-solid fa-credit-card"></i> Parcele no cartão </p>
            </div>
            {item && <>
                {item.attributes.colors.length > 0 &&
                    <div className={style.optionContainer}>
                        <p className={style.optionContainerText}>Cores do Produto</p>
                        <div className={style.colorsContainer}>
                            {item && item.attributes.colors.map((color, i) => {
                                return <span key={`_${i}_color`} style={{backgroundColor: `${color.color}`}} className={style.colorBox} title={color.color_name}></span>
                            })}
                        </div>
                    </div>
                }
                {item.attributes.size.length > 0 &&
                    <div className={style.optionContainer}>
                        <p className={style.optionContainerText}>Tamanho</p>
                        <div className={style.colorsContainer}>
                            {item && item.attributes.size.map((size, i) => {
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
                        <button className={style.favoriteBtn} onClick={()=>{ user && EF_FavoriteItem() || navigate(PagesRoutes.LoginPage) }}>
                            { isFavorited
                                && <> <i class="fa-solid fa-heart-circle-check"></i> Remover favorito </>
                                || <> <i class="fa-regular fa-heart"></i> Favoritar </>
                            } 
                        </button>
                        <button className={style.favoriteBtn} onClick={()=>{ user && Cart() || navigate(PagesRoutes.LoginPage) }}>
                            { isOnCart
                                && <> <i class="fa-solid fa-bag-shopping"></i> Remover do Carrinho </>
                                || <> <i class="fa-solid fa-plus"></i> Adicionar ao Carrinho </>
                            } 
                        </button>
                        <button className={style.buyBtn} onClick={createCheckout} >Comprar</button>
                        { dmButton && dmButton.name != '' && <a className={style.buyBtn} href={dmButton.link} target='_blank' >{dmButton.name}</a> }
                        { user &&
                            <button className={style.shippingTaxBtn} onClick={()=>{ setWindows((prev)=> ({...prev, windowShippingOption: true})) }} >
                                <i class="fa-solid fa-truck-fast"></i>
                                {selectedShippingOption
                                    && `${selectedShippingOption.carrier} | ${ConverterParaReal(selectedShippingOption.value)}`
                                    || 'Calcular Frete'
                                }
                            </button>
                        }
                    </div>
                </>
                : <p className={style.outStock}>Sem estoque</p>
            }
            {user &&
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
            }
        </div>
    )
}