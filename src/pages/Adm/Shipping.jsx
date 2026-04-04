import style from './Shipping.module.css'
import SellerDeliveryPanel from '../../components/Shipping/SellerDeliveryPanel'

export function Shipping (){
    return (
        <section className={style.container}>
            <SellerDeliveryPanel  />
        </section>
    )
}
