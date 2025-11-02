import { supabase } from "./supabaseClient"
import { GetImagesOnStorage, InsertOnTable, RemoveFromTableWhere, SelectOnTableWhere } from "./supabaseActions"

export function GetUser () {

    // try to get from localStorage
    const local_user = JSON.parse(localStorage.getItem('local_user'))
    if (local_user) return local_user
    else GetUserSupabase()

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

export async function SetFavoriteItem (item_id, action = 'get') {
    // action | get, add or remove
    if (action == 'get'){
        const isFavorited = await SelectOnTableWhere('storeTest_favorites', 'item_id', 'item_id', item_id, true)
        if (isFavorited && isFavorited.item_id == item_id) return true; else false
    }else if (action == 'add'){
        const user = GetUser()
        await InsertOnTable('storeTest_favorites', {user_uid: user.id, item_id: item_id }, ['id'])
        return true
    }else {
        RemoveFromTableWhere('storeTest_favorites', 'item_id', item_id)
        return false
    }
}

export async function AddRemoveToCart (item_qtd = {item_id: null, qtd: 1}, action = 'get') {
    const user = GetUser()
    if (action == 'get'){
        const { data } = await supabase.from('storeTest_user_cart').select('*').eq('UID', user.id).eq('item_id', item_qtd.item_id).single()
        if (data) return true
        return false
    }else if (action == 'add'){
        const toSend = {...item_qtd, UID: user.id}
        const data = await InsertOnTable('storeTest_user_cart', toSend, ['UID', 'item_id'])
        if (data) return true
        else {
            console.log(`Erro ao adicionar item ao carrinho: ${error.message}`)
            return false
        }
    }else if (action == 'remove'){
        RemoveFromTableWhere('storeTest_user_cart', 'item_id', item_qtd.item_id)
    }
}