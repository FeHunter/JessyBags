import { APP_SETTINGS } from '../config/AppSettings'
import { supabase } from './supabaseClient'

export function getPublicStorageUrl(path, bucket = APP_SETTINGS.storage.imagesBucket) {
  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl
}
