import { useState } from 'react'
import style from './ProductPageDetails.module.css'

export function ProductPageDetails ({item}){

    const [isColor, setIsColor] = useState(true)
    const colors = ["whitesmoke", "lightgray", "gray"]

    const [isSize, setIsSize] = useState(true)
    const size = ["PP", "P", "M", "G"]

    return (
        <div className={style.details}>
            <h2 className={style.title}>{item && item.name || 'Nome do produto'}</h2>
            <div className={style.priceDetails}>
                <p className={style.price}>R$ {item && item.price || 'Valor'}</p>
                <p className={style.installments}>5x de R$ Valor</p>
            </div>
            {isColor &&
                <div className={style.optionContainer}>
                    <p>Cor</p>
                    <div className={style.colorsContainer}>
                        {colors.map((color, i) => {
                            return <span key={`_${i}_color`} style={{backgroundColor: `${color}`}} className={style.colorBox} ></span>
                        })}
                    </div>
                </div>
            }
            {isSize &&
                <div className={style.optionContainer}>
                    <p>Tamanho</p>
                    <div className={style.colorsContainer}>
                        {size.map((size, i) => {
                            return <span key={`_${i}_size`} className={style.sizeBox}>{size}</span>
                        })}
                    </div>
                </div>
            }
            <div className={style.buttonsContainer}>
                <button className={style.favoriteBtn}> <i class="fa-regular fa-heart"></i> Favoritar</button>
                <button className={style.buyBtn}>Comprar</button>
                <button className={style.addCartBtn}>Adicionar Ao Carrinho</button>
                <button className={style.shippingTaxBtn}> <i class="fa-solid fa-truck-fast"></i> Calcular Frete</button>
            </div>
        </div>
    )
}