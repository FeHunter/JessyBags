import { supabase } from "./supabaseClient"
import { GetImagesOnStorage, SelectOnTableWhere } from "./supabaseActions"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

export function GetUser () {
    return useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            const { data } = await supabase.auth.getSession()
            if (!data.session) return null
            const extra_data = await SelectOnTableWhere('storeTest_user','*','user_uid', data.session.user.id)
            return {
                ...data.session.user,
                profile: extra_data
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