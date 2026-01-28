import { supabase } from "./supabaseClient"
import { GetImagesOnStorage, InsertOnTable, RemoveFromTableWhere, SelectOnTableWhere } from "./supabaseActions"
import { SuapbaseCallEdgeFunction } from "./supabaseEdgeFunctionsCall"

export function GetUser () {

    // get user auth with supabase
    const GetUserSupabase = async () => {
        supabase.auth.onAuthStateChange(async (event, session)=>{
        if (session){
            const { user } = session
            if (user) {
                localStorage.setItem('local_user', JSON.stringify(user))
                return user
            }
        }})
    }

    // try to get from localStorage
    const local_user = JSON.parse(localStorage.getItem('local_user'))
    if (local_user) return local_user
    else GetUserSupabase()

    return null
}

export async function GetProductImages (bucketName = '', pathName = '') {
    let obj = {
        cover_img: null,
        images: null
    }
    // Cover Image
    const get_cover = await GetImagesOnStorage(bucketName, pathName, 'cover')
    if (get_cover) obj.cover_img = get_cover[0]
    // Images
    const get_images = await GetImagesOnStorage(bucketName, pathName, 'image_')
    if (get_images) obj.images = get_images
    return obj
}
export async function GetProductUniqueImage ( bucketName = '', pathName = '') {
  const images = await GetImagesOnStorage(bucketName, pathName, 'image_0')
  if (!images || images.length === 0) return null
  return images[0]
}

/* FAVORITE ITEM */
export async function VerifyFavoritedItem (item_id) {
    const data = await SelectOnTableWhere('storeTest_favorites', 'item_id', 'item_id', item_id)
    if (data) return true
    return false
}
export async function SupabaseFavoriteItem (item_id) {
    const data = await SuapbaseCallEdgeFunction('userProductActions', {instruction: 'favorite', item_id: item_id})
    return data.response
}

/* CART ITEM */
export async function VerifyOnCartItem (item_id) {
    const data = await SelectOnTableWhere('storeTest_user_cart', 'item_id', 'item_id', item_id)
    if (data) return true
    return false
}
export async function SupabaseCartItem (item_id, item_qtd) {
    const data = await SuapbaseCallEdgeFunction('userProductActions', {instruction: 'cart', item_id: item_id, qtd: item_qtd})
    return data.response
}
export async function SupabaseCartItemQuantity (item_id, item_qtd){
    const data = await SuapbaseCallEdgeFunction('userProductActions', {instruction: 'cart_quantity', item_id: item_id, qtd: item_qtd})
    return data.response
}