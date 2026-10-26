export const shippingStatuses = {
  CREATED: 'pending',
  LABEL_GENERATED: 'ready_to_ship',
  SHIPPED: 'in_transit',
  DELIVERED: 'delivered',
  CANCELED: 'canceled',
}

export const shippingStepIndex = (steps, key) => steps.findIndex(step => step.key === key)
