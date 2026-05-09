import { supabase } from "./supabaseClient"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { GetImagesOnStorage, SelectOnTableWhere } from "./supabaseActions"
import { SuapbaseCallEdgeFunction } from "./supabaseEdgeFunctionsCall"
import PagesRoutes from "../../assets/PagesRoutes"

export function GetUser () {
    const default_img = 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'
    return useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            const { data } = await supabase.auth.getSession()
            if (!data.session) return null
            const extra_data = await SelectOnTableWhere('storeTest_user','*','user_uid', data.session.user.id)
            
            // Get user Profile (NAME & PHOTO)
            let defaultUserName = null
            let defaultUserImage = null
            if (data.session.user){
                // User name
                if (extra_data?.profile?.name){
                    defaultUserName = extra_data.profile.name
                }else if (data.session.user.user_metadata?.displayName) {
                    defaultUserName = data.session.user.user_metadata.displayName
                }else if (data.session.user.user_metadata?.name) {
                    defaultUserName = data.session.user.user_metadata?.name
                }else {
                    defaultUserName = ''
                }
                // User profile photo
                if (data.session.user?.app_metadata?.provider === 'google'){
                    defaultUserImage = data.session.user?.user_metadata?.avatar_url
                }else if (data.session.user?.app_metadata?.provider === 'email' && extra_data?.profile?.image_url){
                    defaultUserImage = extra_data.profile.image_url || default_img
                }
            }

            return {
                ...data.session.user,
                profile: extra_data,
                defaultUserName,
                defaultUserImage
            }
        },
        staleTime: Infinity,
        gcTime: 1000 * 60 * 60,
        refetchOnWindowFocus: false
    })
}

export async function GetProductImages (bucketName = '', pathName = '') {
    let obj = {
        cover_img: null,
        segund_image: null,
        images: null,
        look_image: null,
    }
    // Cover Image
    const get_cover = await GetImagesOnStorage(bucketName, pathName, 'cover_')
    if (get_cover) obj.cover_img = get_cover[0]
    // Cover Segung Image
    const get_segund_image = await GetImagesOnStorage(bucketName, pathName, 'segund_')
    if (get_segund_image) obj.segund_image = get_segund_image[0]
    // Look Image
    const get_look_image = await GetImagesOnStorage(bucketName, pathName, 'similar_look_image')
    if (get_look_image) obj.look_image = get_look_image[0]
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

/* CREATE CHECKOUT */
export async function CreateCheckout (user , shippingOp = {}, OrderItens = []) {
    if (!shippingOp) {
        return { msg: 'Selecione uma opção para entrega.', status: false }
    }
    if (!OrderItens) {
        return { msg: 'Itens do pedido não informados.', status: false }
    }
    if (!user){
        return { msg: 'Usuário não encontrado.', status: false }
    }
    const payload = {
        order_products: OrderItens, /* Array with objs: [ {id: 1, quantity: 2} ] */
        shipping: shippingOp,
        cep: user.profile.address.cep
    }
    try {
        const data = await SuapbaseCallEdgeFunction('infinitePayCheckOut', payload )
        // take user to payment page
        console.log(data)
        if (data) window.open(data.checkOutURL.url, '_self')
    }catch (error) {
        console.log(`Error: ${error.message}`)
        return { msg: 'Algo deu errado ao gerar Checkout, tente novamente.', status: false }
    }
}

/* FAVORITE ITEM */
export function SupabaseFavoriteItem () {

    const { data: user } = GetUser()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({ item_id, isFavorite }) => {
            if (!user) return

            if (isFavorite) {
                return supabase
                    .from('storeTest_favorites')
                    .delete()
                    .eq('item_id', item_id)
                    .eq('user_uid', user.id)
            }

            return supabase
                .from('storeTest_favorites')
                .upsert(
                    { item_id, user_uid: user.id },
                    { onConflict: 'user_uid,item_id' }
                )
        },

        onMutate: async ({ item_id }) => {
            if (!user) return

            await queryClient.cancelQueries(['get_user_product_state'])

            const previous = queryClient.getQueryData(['get_user_product_state'])

            queryClient.setQueryData(['get_user_product_state'], old => {
                if (!old) return old

                const newFavorites = new Set(old.favorites)

                if (newFavorites.has(item_id)) {
                    newFavorites.delete(item_id)
                } else {
                    newFavorites.add(item_id)
                }

                return {
                    ...old,
                    favorites: newFavorites
                }
            })

            return { previous }
        },

        onError: (err, variables, context) => {
            if (context?.previous) {
                queryClient.setQueryData(
                    ['get_user_product_state'],
                    context.previous
                )
            }
        },

        onSettled: () => {
            queryClient.invalidateQueries(['get_user_product_state'])
        }
    })
}

/* CART ITEM */
export function SupabaseCartItem () {

    // toggleCart.isPending
    // toggleCart.isError
    // toggleCart.isSuccess

    const { data: user } = GetUser()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({ item_id, quantity }) => {
            if (!user) return

            if (quantity === 0) {
                return supabase
                    .from('storeTest_user_cart')
                    .delete()
                    .eq('item_id', item_id)
            }

            return supabase
                .from('storeTest_user_cart')
                .upsert(
                    { item_id, user_uid: user.id, quantity },
                    { onConflict: 'user_uid,item_id' }
                )
        },

        onMutate: async ({ item_id, quantity }) => {
            await queryClient.cancelQueries(['get_user_product_state'])

            const previous = queryClient.getQueryData(['get_user_product_state'])

            queryClient.setQueryData(['get_user_product_state'], old => {
                if (!old) return old

                let updatedCart = [...old.cart]

                if (quantity === 0) {
                    updatedCart = updatedCart.filter(
                        item => item.item_id !== item_id
                    )
                } else {
                    const index = updatedCart.findIndex(
                        item => item.item_id === item_id
                    )

                    if (index >= 0) {
                        updatedCart[index] = {
                            ...updatedCart[index],
                            quantity
                        }
                    } else {
                        updatedCart.push({ item_id, quantity })
                    }
                }

                return { ...old, cart: updatedCart }
            })

            return { previous }
        },

        onError: (err, variables, context) => {
            if (context?.previous) {
                queryClient.setQueryData(
                    ['get_user_product_state'],
                    context.previous
                )
            }
        },

        onSettled: () => {
            queryClient.invalidateQueries(['get_user_product_state'])
        }
    })
}
