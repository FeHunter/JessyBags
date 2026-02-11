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
        ready_label: 0,
        in_transit: 0,
        delivered: 0,
        not_paid: 0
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
            ready_label: 0,
            in_transit: 0,
            delivered: 0,
            not_paid: 0
        })

        // Load data
        const data = await SelectOnTableWhere('storetest_shipping', '*, storeTest_orders(*)', '', '', false)
        if (data) {
            let loaded_orders = []
            let counter_status = {
                ready_label: [],
                delivered: [],
                not_paid: [],
                in_transit: []
            }
            for (const order of data){
                const user_data = await SelectOnTableWhere('storeTest_user', 'profile', 'user_uid', `${order.storeTest_orders.user_id}`, true)
                order.user = {
                    name: user_data.profile.name,
                    phone: user_data.profile.phone,
                    image_url: user_data.profile.image_url,
                }
                loaded_orders.push(order)

                // Count status
                if (order.label_generated) {
                    if ( ! counter_status.in_transit.includes(order.order_nsu)){
                        counter_status.in_transit.push(order.order_nsu)
                    }
                }else if (order.status === 'READY_FOR_LABEL') {
                    if ( ! counter_status.ready_label.includes(order.order_nsu)){
                        counter_status.ready_label.push(order.order_nsu)
                    }
                }else if (order.status === 'DELIVERED') {
                    if ( ! counter_status.delivered.includes(order.order_nsu)){
                        counter_status.delivered.push(order.order_nsu)
                    }
                }else if (order.status === 'CREATED') {
                    if ( ! counter_status.not_paid.includes(order.order_nsu)){
                        counter_status.not_paid.push(order.order_nsu)
                    }
                }
            }
            setOrders_status_counter((prev) => ({ ...prev,
                total: loaded_orders.length,
                ready_label: counter_status.ready_label.length,
                in_transit: counter_status.in_transit.length,
                delivered: counter_status.delivered.length,
                not_paid: counter_status.not_paid.length
            }))
            serOrders(loaded_orders)
            console.log(loaded_orders)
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
                                <option value="new">Recentes</option>
                                <option value="old">Antigos</option>
                                <option value="ready_label"> Para Imprimir </option>
                                <option value="in_transit"> Em Transporte </option>
                                <option value="delivered"> Entregues </option>
                                <option value="not_paid"> Não Pagos </option>
                            </select>
                        </div>
                        <div className={style.headerFilterContent}>
                            <label htmlFor='filter_carrier'>Transportadora: </label>
                            <select id='filter_carrier' className={style.headerSelectBtn}>
                                <option value="all">Todos</option>
                                <option value="correios">Correios</option>
                                <option value="sedex">Sedex</option>
                                <option value="jadlog">JadLog</option>
                                <option value="jadlog">Loggi</option>
                            </select>
                        </div>
                    </div>
                    <div className={style.headerInfo}>
                        <p className={style.headerInfoTxt}>Total: <b>{orders_status_counter.total}</b> </p>
                        <p className={style.headerInfoTxt}>Não pagos: <b>{orders_status_counter.not_paid}</b> </p>
                        <p className={style.headerInfoTxt}>Etiquetas a imprimir: <b>{orders_status_counter.ready_label}</b> </p>
                        <p className={style.headerInfoTxt}>Em Transporte: <b>{orders_status_counter.in_transit}</b> </p>
                        <p className={style.headerInfoTxt}>Entregues: <b>{orders_status_counter.delivered}</b> </p>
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