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
        <div className={style.container} style={{ backgroundImage: `URL("${item && item.cover_img || bannerImg}")` }} >
            {item && <p className={style.name}>{item.name}</p>}
            <button className={style.btn} onClick={()=>{goToDetails()}} >Ver mais</button>
        </div>
    )
}