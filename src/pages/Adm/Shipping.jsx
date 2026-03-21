import { useEffect, useState } from 'react'
import style from './Shipping.module.css'
import { ToastContainer, toast } from 'react-toastify'
import SellerDeliveryPanel from '../../components/Shipping/SellerDeliveryPanel'

export function Shipping (){

    return (
        <section className={style.container}>
            <ToastContainer />
            <SellerDeliveryPanel  />
        </section>
    )
}
