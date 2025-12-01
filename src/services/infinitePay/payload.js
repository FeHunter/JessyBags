import { GetUser } from "../supabase/supabaseSiteAction"

const user = GetUser()

const GenerateOrderNSU = () => {
    const user_name = user
    && user.user_metadata.displayName.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '_').toUpperCase()
    || ''
    const timestamp = Date.now().toString(36)
    const random = Math.random().toString(36).substring(2, 10)
    return `${user_name}-${timestamp}${random}`.toUpperCase()
}

export const InfinitePayPayLoad = () => {
  if (user){
    return {
      "handle": "lalunebrecho",
      "redirect_url": "https://lalunejessybags.firebaseapp.com/MinhaConta",
      "order_nsu": GenerateOrderNSU(),
      "customer": {
        "name": user.user_metadata.displayName,
        "email": user.user_metadata.email,
        "phone_number": user.phone || '11900000000'
      },
      "items": null
    }
  }else {
    return false
  }
}