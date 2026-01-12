import { ButtonToConfirm } from '../../Buttons/Buttons'
import style from './ShippingCard.module.css'

export function ShippingCard (){
    return (
        <section className={style.container}>
            <div className={style.header} >
                <h2 className={style.orderNSU}>Pedido ORD123</h2>
                <div className={style.shippingStatus}>
                    <p>Em trânsito</p>
                    <span className={style.statusColorIndication} style={{ backgroundColor: 'orange'}} ></span>
                </div>
                <div className={style.headerClientDetails}>
                    <div className={style.headerClientBox}>
                        <span><i class="fa-solid fa-user"></i></span>
                        <p>Joel</p>
                    </div>
                    <div className={style.headerClientBox}>
                        <span><i class="fa-solid fa-phone"></i></span>
                        (11)91234-5678
                    </div>
                    <div className={style.headerClientBox}>
                        <span><i class="fa-solid fa-envelope"></i></span>
                        joelMiler@gmail.com
                    </div>
                </div>
            </div>
            <div className={style.body}>
                <div className={style.box}>
                    <p >Shipment ID</p>
                    <p className={style.boxInfo}>1001</p>
                </div>
                <div className={style.box}>
                    <p >Transportadora</p>
                    <p className={style.boxInfo}>Correios</p>
                </div>
                <div className={style.box}>
                    <p >Serviço</p>
                    <p className={style.boxInfo}>PAC</p>
                </div>
                <div className={style.box}>
                    <p >Código de rastreio</p>
                    <p className={style.boxInfo}>BR123456789</p>
                </div>
                <div className={style.box}>
                    <p >Peso</p>
                    <p className={style.boxInfo}>1,250 kg</p>
                </div>
                <div className={style.box}>
                    <p >Dimensões</p>
                    <p className={style.boxInfo}>30×20×15 cm</p>
                </div>
                <div className={style.box}>
                    <p>Rastreio</p>
                    <button className={style.boxLink}>
                        <span> <i class="fa-solid fa-truck-fast"></i> </span>
                        Link do Rastreio
                    </button>
                </div>
                <div className={style.box}>
                    <p >Etiqueta</p>
                    <button className={style.boxLink}>
                        <span> <i class="fa-solid fa-print"></i> </span>
                        Link da Etiqueta
                    </button>
                </div>
                <div className={style.box}>
                    <p >Declaração de conteúdo</p>
                    <button className={style.boxLink}>
                        <span> <i class="fa-regular fa-file-pdf"></i> </span>
                        Baixar PDF
                    </button>
                </div>
                <div className={style.box}>
                    <p >Aviso de Recebimento (AR)</p>
                    <button className={style.boxLink}>
                        <span> <i class="fa-regular fa-file-pdf"></i> </span>
                        Baixar AR
                    </button>
                </div>
            </div>
            <div className={style.footer} >
                <ButtonToConfirm icon={'Imprimir Etiqueta'} />
                <ButtonToConfirm icon={'Copiar Rastreio'} />
            </div>
        </section>
    )
}