import { useEffect, useState } from 'react'
import style from './ProductPageDetails.module.css'
import { SetFavoriteItem } from '../../../../services/supabase/supabaseSiteAction'

export function ProductPageDetails ({item}){

    // Favorite
    const [isFavorited, setIsFavorited] = useState(false)
    useEffect(()=>{ FavoriteItem() }, [item])
    const FavoriteItem = async () => {
        if (item){
            const is = await SetFavoriteItem(item.id)
            setIsFavorited(is)
        }
    }

    return (
        <div className={style.details}>
            <h2 className={style.title}>{item && item.name || 'Nome do produto'}</h2>
            <div className={style.priceDetails}>
                <p className={style.price}>R$ {item && item.price || 'Valor'}</p>
                <p className={style.installments}>5x de R$ Valor</p>
            </div>
            {item && item.attributes.colors &&
                <div className={style.optionContainer}>
                    <p>Cor</p>
                    <div className={style.colorsContainer}>
                        {item && item.attributes.colors.map((color, i) => {
                            return <span key={`_${i}_color`} style={{backgroundColor: `${color.color}`}} className={style.colorBox} title={color.color_name}></span>
                        })}
                    </div>
                </div>
            }
            {item && item.attributes.size &&
                <div className={style.optionContainer}>
                    <p>Tamanho</p>
                    <div className={style.colorsContainer}>
                        {item && item.attributes.size.map((size, i) => {
                            return <span key={`_${i}_size`} className={style.sizeBox}><p>{size}</p></span>
                        })}
                    </div>
                </div>
            }
            <div className={style.buttonsContainer}>
                <button className={style.favoriteBtn} onClick={()=>{ FavoriteItem() }}>
                    { isFavorited
                        && <> <i class="fa-solid fa-heart-circle-check"></i> Remove Favorito </>
                        || <> <i class="fa-regular fa-heart"></i> Favoritar </>
                    } 
                </button>
                <button className={style.buyBtn}>Comprar</button>
                <button className={style.addCartBtn}>Adicionar Ao Carrinho</button>
                <button className={style.shippingTaxBtn}> <i class="fa-solid fa-truck-fast"></i> Calcular Frete</button>
            </div>
        </div>
    )
}