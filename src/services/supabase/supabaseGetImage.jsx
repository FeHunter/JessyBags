import { supabase } from './supabaseClient'

const IMAGE_SIZES = {
    superLow: { width: 50, quality: 20 },
    low: { width: 200, quality: 40 },
    medium: { width: 500, quality: 75 },
    high: { width: 1200, quality: 90 }
}

// export function SupabaseGetImage (path = '', size = "medium") {
//   const config = IMAGE_SIZES[size] || IMAGE_SIZES.medium

//   const { data } = supabase.storage.from('storeTest_Images').getPublicUrl(path, {
//       transform: {
//         width: config.width,
//         quality: config.quality
//       }
//     })

//   return data.publicUrl || ''
// }

export function SupabaseGetImage (url, size = 'medium') {
    const config = IMAGE_SIZES[size] || IMAGE_SIZES.medium

    const params = new URLSearchParams({width: config.width, quality: config.quality})
    return `${url}?${params.toString()}`
}