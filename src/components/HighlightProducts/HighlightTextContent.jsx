import { useNavigate } from 'react-router-dom'
import style from './HighlightTextContent.module.css'

export function HighlightTextContent ({ text }) {

    const navigate = useNavigate()

    const NavigateToProductList = () => {
        navigate('/Lista-De-Produtos/promo:')
    }

    return (
        <div className={style.container}>
            <h2 className={style.itemTextText} > {text || ''} </h2>
            <button className={style.button} onClick={NavigateToProductList} >Ver mais...</button>
        </div>
    )
}