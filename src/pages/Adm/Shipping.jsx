import { useState } from 'react'
import { Footer } from '../../components/Footer/Footer'
import { Header } from '../../components/Header/Header'
import { DefaultPageLayout } from '../../components/default_page_layout/DefaultPageLayout'
import style from './Shipping.module.css'
import { UserAddressForm } from '../../components/Forms/userForms/userAddressForm'
import { PopUpWindow } from '../../components/Windows/PopUp/PopUpWindow'
import { ToastContainer, toast } from 'react-toastify'

export function Shipping (){

    const [loading, setLoading] = useState(true)

    // windows
    const [popUps, setPopUps] = useState({
        address: false
    })

    // Save host address
    const SaveAddress = async (values) => {
        console.log(values)
        try {
            toast('Salvando endereço...')
            const { data: { session } } = await supabase.auth.getSession()
            if (!session) {
                toast('Usuário não autenticado')
                return
            }

            // const SUPABASE_URL = 'https://jrxdgxvgbwkzclwryzmn.supabase.co'
            // const resp = await fetch(`${SUPABASE_URL}/functions/v1/userAddressForm`, {
            //     method: 'POST',
            //     headers: { Authorization: `Bearer ${session.access_token}`, },
            //     body: JSON.stringify(values)
            // })

            // if (!resp.ok){
            //     console.log(resp.json().then((res)=>{console.log(res)}))
            //     toast("Algo deu errado, tente novamente.")
            // }
        }catch (err){
            console.log(`Erro to save host addres: ${err.message}`)
        }finally {
            setPopUps({...popUps, address: false })
        }
    }

    return (
        <DefaultPageLayout
            header={<Header/>}
            container={
                <section className={style.container}>
                    <ToastContainer />
                    <div>
                        <p>Endereço de saída</p>
                        <button onClick={()=>{ setPopUps({...popUps, address: true }) }} >Alterar Endereço</button>
                        <PopUpWindow title={"Endereço de saída (host)"} customStyle={style.addresForm} toggle={popUps.address} onClose={()=>{ setPopUps({...popUps, address: false }) }} >
                            <UserAddressForm  initialData={{}} readValues={(values)=>{ SaveAddress(values) }} />
                        </PopUpWindow>
                    </div>
                </section>
            }
            footer={<Footer/>}
        />
    )
}