export const Shipping_Steps = [
  {
    key: "CREATED",
    label: "Criado",
    icon: <i class="fa-solid fa-boxes-packing"></i>
  },
  {
    key: "LABEL_GENERATED",
    label: "Etiqueta Gerada",
    icon: <i class="fa-solid fa-tag"></i>
  },
  {
    key: "SHIPPED",
    label: "Em trânsito",
    icon: <i class="fa-solid fa-truck-fast"></i>
  },
  {
    key: "DELIVERED",
    label: "Entregue",
    icon: <i class="fa-solid fa-clipboard-check"></i>
  },
  {
    key: "CANCELED",
    label: "Cancelado",
    icon: <i class="fa-solid fa-ban"></i>
  },
]

export const Shipping_Status_Map = {
  CREATED: "pending",
  LABEL_GENERATED: "ready_to_ship",
  SHIPPED: "in_transit",
  DELIVERED: "delivered",
  CANCELED: "canceled",
}

/*
  Mental Map: CREATED → READY_FOR_LABEL → LABEL_GENERATED → SHIPPED → DELIVERED
  Expected on DB: shipping_status = ANY (ARRAY['pending'::text, 'ready_to_ship'::text, 'in_transit'::text, 'delivered'::text])
*/
