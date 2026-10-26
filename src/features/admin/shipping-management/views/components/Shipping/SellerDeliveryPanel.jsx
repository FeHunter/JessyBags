import style from './SellerDeliveryPanel.module.css'
import { ShippingCard } from './ShippingCard'
import { StatusModal } from './ShippingModal'
import { Shipping_Steps } from './SHIPPING_STEPS_AND_MAPS'
import { shippingStepIndex } from '../../../model/shippingStatuses'
import { useShippingManagementViewModel } from '../../../viewmodels/useShippingManagementViewModel'

const filters = [
  { key: 'all', label: 'Todos' },
  { key: 'paid', label: 'Pagos' },
  { key: 'pending_ship', label: 'Para enviar' },
  { key: 'delivered', label: 'Entregues' },
  { key: 'canceled', label: 'Cancelados' },
]

export default function SellerDeliveryPanel() {
  const vm = useShippingManagementViewModel()
  const stepIndex = key => shippingStepIndex(Shipping_Steps, key)

  return <>
    <div className={style.container}>
      {vm.selectedShipment && <StatusModal
        row={vm.selectedShipment}
        stepIndex={stepIndex}
        SHIPPING_STEPS={Shipping_Steps}
        onConfirm={vm.confirmUpdate}
        onClose={() => vm.setSelectedShipment(null)}
        saving={vm.updatingId === vm.selectedShipment.id}
      />}
      <header className={style.headerContainer}>
        <div className={style.headerTop}>
          <div><h1>Gestão de entregas</h1><p>Atualize o status de envio dos pedidos pagos</p></div>
          <button type="button" onClick={vm.retry}>↻ Atualizar</button>
        </div>
        <div className={style.headerBottom}>
          {[
            { label: 'Total', value: vm.counts.all, color: '#94a3b8' },
            { label: 'Pagos', value: vm.counts.paid, color: '#34d399' },
            { label: 'Aguardando envio', value: vm.counts.pending_ship, color: '#fbbf24' },
            { label: 'Entregues', value: vm.counts.delivered, color: '#60a5fa' },
            { label: 'Cancelados', value: vm.counts.canceled, color: '#ff6347' },
          ].map(item => <div key={item.label} className={style.headerBottomBox}>
            <p style={{ color: item.color }}>{item.value}</p><p style={{ color: item.color }}>{item.label}</p>
          </div>)}
        </div>
      </header>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '20px 32px 0' }}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <label htmlFor="shipping-search">Buscar pedido ou cliente</label>
          <input id="shipping-search" value={vm.search} onChange={event => vm.setSearch(event.target.value)} placeholder="Buscar por NSU ou nome…" />
          {filters.map(tab => <button type="button" key={tab.key} aria-pressed={vm.filter === tab.key} onClick={() => vm.setFilter(tab.key)}>
            {tab.label} ({vm.counts[tab.key]})
          </button>)}
        </div>
      </div>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '16px 32px 0' }}>
        {vm.loading ? <p role="status">Carregando entregas…</p>
          : vm.error ? <div role="alert"><p>{vm.error.message}</p><button type="button" onClick={vm.retry}>Tentar novamente</button></div>
            : vm.shipments.length === 0 ? <p>Nenhum pedido encontrado.</p>
              : <div className={style.ordersList}>{vm.shipments.map(order => <ShippingCard
                key={order.id} mainOrder={order} onOpenModal={vm.setSelectedShipment} updating={vm.updatingId}
              />)}</div>}
      </div>
    </div>
    <style>{`@keyframes slideIn{from{transform:translateX(20px);opacity:0}to{transform:none;opacity:1}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes slideUp{from{transform:translateY(100%)}to{transform:none}}`}</style>
  </>
}
