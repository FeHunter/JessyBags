import { useNavigate } from 'react-router-dom'
import style from './HighlightProducts.module.css'

export function HighlightProducts ({item}) {

    const navigate = useNavigate()
     const goToDetails = () => {
        navigate(`/ProductPage/${item.id}`)
        // Recarregar somente na página do produto
        if (window.location.pathname.includes("/ProductPage/")) {
            location.reload()
        }
    }

    const bannerImg = "https://images.pexels.com/photos/28216688/pexels-photo-28216688.png"

    return (
        <button
            className={style.container}
            style={{ backgroundImage: `URL("${item && item.cover_img || bannerImg}")` }}
            onClick={()=>{goToDetails()}}
            title={`Produto em destaque: ${item.name}`}
            alt={`Imagem do produto ${item.name}, exibida em cartão em destaque.`}
        >
            {item && <p className={style.name} >{item.name}</p>}
        </button>
    )
}