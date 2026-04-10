import { supabase } from './supabaseClient'

const IMAGE_SIZE = {
    superLow: { width: 50, quality: 20 },
    low: { width: 200, quality: 40 },
    medium: { width: 500, quality: 75 },
    high: { width: 1200, quality: 90 }
}

export function SupabaseGetImage (url, size = 'medium') {
    const config = IMAGE_SIZE[size] || IMAGE_SIZE.medium

    // const { data } = supabase.storage.from('')

    const params = new URLSearchParams({width: config.width, quality: config.quality})
    return `${url}?${params.toString()}`
}