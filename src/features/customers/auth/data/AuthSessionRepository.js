import { supabase } from '../../../../shared/lib/supabaseClient'

const defaultAvatar = 'https://images.pexels.com/photos/28216688/pexels-photo-28216688.png'

export const authSessionRepository = {
  async getCurrentUser() {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
    if (sessionError) throw new Error('Não foi possível validar sua sessão.', { cause: sessionError })
    const authUser = sessionData.session?.user
    if (!authUser) return null

    const { data: profile, error: profileError } = await supabase
      .from('storeTest_user')
      .select('*')
      .eq('user_uid', authUser.id)
      .maybeSingle()

    if (profileError) throw new Error('Não foi possível carregar o perfil.', { cause: profileError })

    const defaultUserName = profile?.profile?.name
      || authUser.user_metadata?.displayName
      || authUser.user_metadata?.name
      || ''
    const defaultUserImage = authUser.app_metadata?.provider === 'google'
      ? authUser.user_metadata?.avatar_url
      : authUser.app_metadata?.provider === 'email'
        ? profile?.profile?.image_url || defaultAvatar
        : defaultAvatar

    return { ...authUser, profile, defaultUserName, defaultUserImage }
  },
}
