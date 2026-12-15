import { StorePageLayout } from '../../../../shared/layout/StorePageLayout'
import SellerDeliveryPanel from './components/Shipping/SellerDeliveryPanel'

export function ShippingManagementView({ embedded = false }) {
  const content = <main><SellerDeliveryPanel /></main>
  return embedded ? content : <StorePageLayout>{content}</StorePageLayout>
}
