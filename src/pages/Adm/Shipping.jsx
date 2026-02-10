import { useEffect, useState } from 'react'
import style from './Shipping.module.css'
import { UserAddressForm } from '../../components/Forms/userForms/userAddressForm'
import { PopUpWindow } from '../../components/Windows/PopUp/PopUpWindow'
import { ToastContainer, toast } from 'react-toastify'
import { ShippingCard } from '../../components/Forms/Shipping/ShippingCard'
import { ButtonToConfirm } from '../../components/Buttons/Buttons'
import { SelectOnTableWhere } from '../../services/supabase/supabaseActions'

export function Shipping (){

    const [loading, setLoading] = useState(true)
    const [orders, serOrders] = useState(null)
    // BUG on counter status
    const [orders_status_counter, setOrders_status_counter] = useState({
        total: 0,
        in_transit: 0,
        delivered: 0 
    })
    // windows
    const [popUps, setPopUps] = useState({
        address: false
    })


    // USE EFFECTS
    useEffect(()=>{
        LoadOrders()
    },[])


    // FUNCTIONS
    const LoadOrders = async () => {
        // reset status counter
        setOrders_status_counter({
            total: 0,
            in_transit: 0,
            delivered: 0 
        })

        // Load data
        const data = await SelectOnTableWhere('storetest_shipping', '*, storeTest_orders(*)', '', '', false)
        if (data) {
            let loaded_orders = []
            for (const order of data){
                const user_data = await SelectOnTableWhere('storeTest_user', 'profile', 'user_uid', `${order.storeTest_orders.user_id}`, true)
                order.user = {
                    name: user_data.profile.name,
                    phone: user_data.profile.phone,
                    image_url: user_data.profile.image_url,
                }
                loaded_orders.push(order)

                // Count status
                if (order.status === 'CREATED') {
                    setOrders_status_counter((prev) => ({ ...prev, total: prev.in_transit ++ }))
                }else if (order.status === 'DELIVERED') {
                    setOrders_status_counter((prev) => ({ ...prev, total: prev.delivered ++ }))
                }
            }
            setOrders_status_counter((prev) => ({ ...prev, total: loaded_orders.length }))
            serOrders(loaded_orders)
        }
    }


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
                <div className={style.hostAddressContent}>
                    <span><b>Endereço de saída:</b> Rua , N°, Cidade - CEP: 00000-000</span>
                    <ButtonToConfirm icon={'Alterar Endereço'} onClick={()=>{ setPopUps({...popUps, address: true }) }} />
                </div>
                {/* {`${userAddress?.street || '...'}, N° ${userAddress?.number || '...'}, ${userAddress?.city || '...'} - ${userAddress?.cep || '...'}`}  */}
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
                        <p className={style.headerInfoTxt}>Total: {orders_status_counter.total} </p>
                        <p className={style.headerInfoTxt}>Em Transporte: {orders_status_counter.in_transit} </p>
                        <p className={style.headerInfoTxt}>Entregues: {orders_status_counter.delivered} </p>
                    </div>
                </div>
                <div className={style.bodyDashboard}>
                    { orders && orders.map((order, i) => {
                        return <ShippingCard key={`order_${i}`} order={order} />
                    }) }
                </div>
            </div>
        </section>
    )
}