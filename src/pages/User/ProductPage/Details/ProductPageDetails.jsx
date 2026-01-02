import { useEffect, useState } from 'react'
import style from './ProductPageDetails.module.css'
import { AddRemoveToCart, GetUser, SetFavoriteItem } from '../../../../services/supabase/supabaseSiteAction'
import { SelectOnTableWhere } from '../../../../services/supabase/supabaseActions'
import { ConverterParaReal } from '../../../../utils/utils'
import { SuapbaseCallEdgeFunction } from '../../../../services/supabase/supabaseEdgeFunctionsCall'
import { InfinitePayPayLoad } from '../../../../services/infinitePay/payload'
import { useNavigate } from 'react-router-dom'
import PagesRoutes from '../../../../assets/PagesRoutes'
import { toast, ToastContainer } from 'react-toastify'

export function ProductPageDetails ({item}){

    // navigate
    const navigate = useNavigate()

    // user
    const user = GetUser()

    // Favorite
    const [isFavorited, setIsFavorited] = useState(false)
    useEffect(()=>{ if (item) FavoriteItem() }, [item])
    const FavoriteItem = async () => {
        if (item.id){
            const is = await SetFavoriteItem(item.id, 'get')
            setIsFavorited(is)
        }
    }
    const RemoveFromFavorite = async () => {
        let is;
        if (isFavorited) is = await SetFavoriteItem(item.id, 'remove')
        else is = await SetFavoriteItem(item.id, 'add')
        setIsFavorited(is)
    }

    // Add to Cart
    const [isOnCart, setIsOnCart] = useState(false)
    useEffect(()=>{ if (item) VerifyOnCard() }, [item])
    const VerifyOnCard = async () => {
        const onCart = await AddRemoveToCart({item_id: item.id, qtd: 1}, 'get')
        setIsOnCart(onCart)
    }
    const AddRemoveToCartButton = async () => {
        if (user){
            const action = isOnCart ? 'remove' : 'add'
            const status = await AddRemoveToCart({item_id: item.id, qtd: 1}, action)
            setIsOnCart(status)
        }else {
            navigate(PagesRoutes.LoginPage)
        }
    }

    // Create a Checkout
    const createCheckout = async () => {
        if (user){
            const product = [{id: item.id, quantity: 1}]
            try {
                const data = await SuapbaseCallEdgeFunction('infinitePayCheckOut', {order_products: product})
                if (data) window.open(data.checkOutURL.url, '_self')
            }catch (error) {
                toast("Algo deu errado ao gerar Checkout, tente novamente.")
                console.log(`Error: ${error.message}`)
            }
        }else {
            navigate(PagesRoutes.LoginPage)
        }
    }

    // Get DM Button option
    const [dmButton, setDmButton] = useState(null)
    useEffect(()=>{ LoadDataOnDB() }, [])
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
            <ToastContainer/>
            <h2 className={style.title}>{item && item.name || 'Nome do produto'}</h2>
            <div className={style.priceDetails}>
                <p className={style.price}>{ConverterParaReal(item && item.price || 0)}</p>
                {/* <p className={style.installments}>5x de R$ Valor</p> */}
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
                        <button className={style.favoriteBtn} onClick={()=>{ user && RemoveFromFavorite() || navigate(PagesRoutes.LoginPage) }}>
                            { isFavorited
                                && <> <i class="fa-solid fa-heart-circle-check"></i> Remover favorito </>
                                || <> <i class="fa-regular fa-heart"></i> Favoritar </>
                            } 
                        </button>
                        <button className={style.favoriteBtn} onClick={()=>{ user && AddRemoveToCartButton() || navigate(PagesRoutes.LoginPage) }}>
                            { isOnCart
                                && <> <i class="fa-solid fa-bag-shopping"></i> Remover do Carrinho </>
                                || <> <i class="fa-solid fa-plus"></i> Adicionar ao Carrinho </>
                            } 
                        </button>
                        <button className={style.buyBtn} onClick={createCheckout} >Comprar</button>
                        { dmButton && dmButton.name != '' && <a className={style.buyBtn} href={dmButton.link} target='_blank' >{dmButton.name}</a> }
                        {/* <button className={style.shippingTaxBtn}> <i class="fa-solid fa-truck-fast"></i> Calcular Frete</button> */}
                    </div>
                </>
                : <p className={style.outStock}>Sem estoque</p>
            }
            
        </div>
    )
}