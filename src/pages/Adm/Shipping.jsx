import { useState } from 'react'
import { Footer } from '../../components/Footer/Footer'
import { Header } from '../../components/Header/Header'
import { DefaultPageLayout } from '../../components/default_page_layout/DefaultPageLayout'
import style from './Shipping.module.css'
import { UserAddressForm } from '../../components/Forms/userForms/userAddressForm'
import { PopUpWindow } from '../../components/Windows/PopUp/PopUpWindow'

export function Shipping (){

    const [loading, setLoading] = useState(true)

    // windows
    const [popUps, setPopUps] = useState({
        address: false
    })

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.container}>
                    <div>
                        <p>Endereço de saída</p>
                        <button onClick={()=>{ setPopUps({...popUps, address: true }) }} >Alterar Endereço</button>
                        <PopUpWindow title={"Endereço de saída (host)"} customStyle={style.addresForm} toggle={popUps.address} onClose={()=>{ setPopUps({...popUps, address: false }) }} >
                            <UserAddressForm />
                        </PopUpWindow>
                    </div>
                </section>
            }
            footer={<Footer/>}
        />
    )
}