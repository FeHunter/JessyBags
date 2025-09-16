import { useState } from 'react'
import style from './ProductPageDetails.module.css'

export function ProductPageDetails (){

    const [isColor, setIsColor] = useState(true)
    const colors = ["whitesmoke", "lightgray", "gray"]

    return (
        <div className={style.details}>
            <h2 className={style.title}>Nome do produto</h2>
            <div className={style.priceDetails}>
                <p className={style.price}>R$ Valor</p>
                <p className={style.installments}>5x de R$ Valor</p>
            </div>
            {isColor &&
                <div>
                    <p>Cor</p>
                    <div className={style.colorsContainer}>
                        {colors.map((color, i) => {
                            return <span key={`_${i}_color`} style={{backgroundColor: `${color}`}} className={style.colorBox} ></span>
                        })}
                    </div>
                </div>
            }
        </div>
    )
}