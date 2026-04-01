import { useState } from 'react'
import { ButtonToConfirm } from '../../Buttons/Buttons'
import { PopUpWindow } from '../../Windows/PopUp/PopUpWindow'
import style from './SalesCardForm.module.css'

export function SalesCardForm ({sale, handleUpdate, handleRemove}) {

    const [popUpWindow, setPopUpWindow] = useState(false)
    const [off, setOff] = useState(parseFloat(sale?.sales_off))
    const [active, setActive] = useState(sale.active || false)
    const created_by_user = sale?.storeTest_user?.profile || null
    const created_at = new Date(sale?.created_at).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short' })
    const updated_at = new Date(sale?.updated_at).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short' })

    const onUpdate = () => {
        handleUpdate({
            ...sale,
            sales_off: off,
            active: active
        })
    }

    const onDelete = () => {
        handleRemove(sale.id)
    }

    return (
        <div className={style.container}>
            <div className={style.dateInfo}>
                <p className={style.dateInfoText} >Criado: {created_at} </p>
                <p className={style.dateInfoText} >Atualizado: {updated_at} </p>
                <p className={style.dateInfoText} >Por: {created_by_user?.name} </p>
            </div>
            <p className={style.saleName} >
                <i class="fa-solid fa-tag"></i> &nbsp;
                {`${sale?.tag_name}`.toLocaleUpperCase()}
            </p>
            <div className={style.actionsField}>
                <div className={style.inputField} >
                    <label htmlFor="sales_off">Desconto em % </label>
                    <input type='number' id='sales_off' className={style.input} placeholder='% off'
                        value={off}
                        onChange={(e)=>{ setOff(parseFloat(e.target.value)) }}
                    />
                </div>
                <div className={style.inputField}>
                    <label htmlFor="active_sale">Promoção Ativa: </label>
                    <input type="checkbox" id='active_sale' className={style.input}
                        checked={active}
                        onChange={(e)=>{ setActive(e.target.checked) }}
                    />
                </div>
            </div>
            <div className={style.buttonsField}>
                <ButtonToConfirm title={'Atualizar Promoção'} icon={<><i class="fa-solid fa-arrows-rotate"></i> Atualizar</>} onClick={onUpdate} />
                <ButtonToConfirm title={'Remover Promoção'} icon={<><i class="fa-solid fa-trash"></i> Remover</>} onClick={()=>{ setPopUpWindow(true) }} />
            </div>
            <PopUpWindow
                title={`Confirmar remoção de promoção ${sale?.tag_name}`}
                toggle={popUpWindow}
                onClose={()=>{ setPopUpWindow(false) }}
            >
                <div className={style.confirmRemoveWindow} >
                    <p>Confirmação de remoção da promoção <b>{sale?.tag_name}</b>, esta ação não poderá ser desfeita.</p>
                    <ButtonToConfirm title={`Sim, remover promoção ${sale?.tag_name}.`} icon={`Sim, remover`} onClick={onDelete} />
                    <ButtonToConfirm title={`Cancelar remoção da prmoção ${sale?.tag_name}`} icon={'Cancelar'} onClick={()=>{ setPopUpWindow(false) }} />
                </div>
            </PopUpWindow>
        </div>
    )
}