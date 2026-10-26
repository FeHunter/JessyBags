import { ordersRepository } from '../../../orders'

export const paymentConfirmationRepository = {
  getOrderStatus: (userId, orderNsu) => ordersRepository.getOrderByNsu(userId, orderNsu),
}
