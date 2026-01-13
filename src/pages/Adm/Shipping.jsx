import { useState } from 'react'
import style from './Shipping.module.css'
import { UserAddressForm } from '../../components/Forms/userForms/userAddressForm'
import { PopUpWindow } from '../../components/Windows/PopUp/PopUpWindow'
import { ToastContainer, toast } from 'react-toastify'
import { ShippingCard } from '../../components/Forms/Shipping/ShippingCard'

export function Shipping (){

    const [loading, setLoading] = useState(true)

    // windows
    const [popUps, setPopUps] = useState({
        address: false
    })

    // Save host address
    const SaveAddress = async (values) => {
        if (values){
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
    }

    return (
        <section className={style.container}>
            <ToastContainer />
            <div className={style.boxContainer}>
                <p>Endereço de saída</p>
                <button onClick={()=>{ setPopUps({...popUps, address: true }) }} >Alterar Endereço</button>
                <PopUpWindow title={"Endereço de saída (host)"} customStyle={style.addresForm} toggle={popUps.address} onClose={()=>{ setPopUps({...popUps, address: false }) }} >
                    <UserAddressForm  initialData={{}} readValues={(values)=>{ SaveAddress(values) }} />
                </PopUpWindow>
            </div>
            <div className={style.boxContainer}>
                <div className={style.headerDashboard}>
                    <div className={style.searchArea}>
                        <input className={style.headerInputSearch} type="text" name="search" id="search" placeholder='Cliente, N° pedido...' />
                        <i class="fa-solid fa-magnifying-glass"></i>
                    </div>
                    <div className={style.headerFilters}>
                        <div className={style.headerFilterContent}>
                            <label htmlFor='input_search'>Ordenar: </label>
                            <select id='input_search' className={style.headerSelectBtn}>
                                <option value="status">Status</option>
                                <option value="date">Recentes</option>
                                <option value="date">Antigos</option>
                            </select>
                        </div>
                        <div className={style.headerFilterContent}>
                            <label htmlFor='filter_carrier'>Transportadora: </label>
                            <select id='filter_carrier' className={style.headerSelectBtn}>
                                <option value="all">Todos</option>
                                <option value="correios">Correios</option>
                                <option value="sedex">Sedex</option>
                                <option value="jadlog">JadLog</option>
                            </select>
                        </div>
                    </div>
                    <div className={style.headerInfo}>
                        <p className={style.headerInfoTxt}>Total: 10</p>
                        <p className={style.headerInfoTxt}>Em Transporte: <span style={{color: 'tomato', fontWeight: 'bold'}}>7</span></p>
                        <p className={style.headerInfoTxt}>Entregues: <span style={{color: 'green', fontWeight: 'bold'}}>3</span></p>
                    </div>
                </div>
                <div className={style.bodyDashboard}>
                    <ShippingCard />
                    <ShippingCard />
                    <ShippingCard />
                </div>
            </div>
        </section>
    )
}