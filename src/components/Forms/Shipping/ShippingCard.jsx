import { ConverterParaReal } from '../../../utils/utils'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import style from './ShippingCard.module.css'

export function ShippingCard ({order}){

    const status_colors = {
        CREATED: 'gray',
        READY_FOR_LABEL: 'orange',
        LABEL_GENERATED: 'lightgreen',
        DELIVERED: 'green'
    }
    const statusColor = status_colors[order.status]

    return (
        <section className={style.container}>
            <div className={style.header} >
                <h2 className={style.orderNSU}> {order.order_nsu} </h2>
                <div className={style.shippingStatus}>
                    <p> {order.status} </p>
                    <span className={style.statusColorIndication} style={{ backgroundColor: statusColor}} ></span>
                </div>
                <div className={style.headerClientDetails}>
                    <div className={style.headerClientBox}>
                        { order.user
                            && <img className={style.userImage} src={order.user.image_url} alt={`user ${order.user.name} image`} />
                            || <span><i class="fa-solid fa-user"></i></span>
                        }
                        <p> {order.user.name} </p>
                    </div>
                    <div className={style.headerClientBox}>
                        <span><i class="fa-solid fa-phone"></i></span>
                        {order.user.phone} 
                    </div>
                </div>
            </div>
            <div className={style.body}>
                <div className={style.box}>
                    <p> Etiqueta Gerada </p>
                    <p> {order.label_generated && 'SIM' || 'NÃO'} </p>
                </div>
                <div className={style.box}>
                    <p >Shipment ID</p>
                    <p className={style.boxInfo}> {order.frenet_shipment_id || '---'} </p>
                </div>
                <div className={style.box}>
                    <p >Transportadora</p>
                    <p className={style.boxInfo}> {order.carrier_name} </p>
                </div>
                <div className={style.box} title='Código de serviço da transportadora'>
                    <p >Código Trans...</p>
                    <p className={style.boxInfo}> {order.shipping_service_code} </p>
                </div>
                <div className={style.box}>
                    <p >Código de rastreio</p>
                    <p className={style.boxInfo}> {order.tracking_code || '---'} </p>
                </div>
                <div className={style.box}>
                    <p>Rastreio</p>
                    { order.tracking_code &&
                        <button className={style.boxLink}
                            onClick={()=>{
                                window.open(`link + code ${order.tracking_code}`, '_blank')
                            }}
                        >
                            <span> <i class="fa-solid fa-truck-fast"></i> </span>
                            Link do Rastreio
                        </button>
                        ||
                        '---'
                    }
                </div>
                <div className={style.box}>
                    <p >Etiqueta URL </p>
                    { order.label_url &&
                        <button className={style.boxLink}
                            onClick={()=>{
                                window.open(order.label_url, '_blank')
                            }}
                        >
                            <span> <i class="fa-solid fa-print"></i> </span>
                            Link da Etiqueta
                        </button>
                        ||
                        '---'
                    }
                </div>
                <div className={style.box} title='Valor do transporte pago pelo cliente'>
                    <p> Valor (cliente) </p>
                    <p className={style.boxInfo}> {ConverterParaReal(order.shipping_price)} </p>
                </div>
            </div>
            <div className={style.footer} >
                <ButtonToConfirm icon={'Imprimir Etiqueta'} />
                <ButtonToConfirm icon={'Copiar Rastreio'} />
            </div>
            <div>
                <p>Criado: { new Date(order.created_at).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', hour12: false }) }</p>
                <p>Atulizado: { new Date(order.updated_at).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', hour12: false }) }</p>
            </div>
        </section>
    )
}