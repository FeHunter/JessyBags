import { supabase } from '../../../../shared/lib/supabaseClient'

const errorMessages = {
  'Invalid login credentials': 'E-mail ou senha incorretos.',
  'User already registered': 'Já existe uma conta com este e-mail.',
  'Email not confirmed': 'Confirme seu e-mail antes de entrar.',
}

function throwAuthError(error) {
  if (!error) return
  const normalized = new Error(errorMessages[error.message] || 'Não foi possível concluir a solicitação. Tente novamente.')
  normalized.cause = error
  throw normalized
}

export const authRepository = {
  async signInWithPassword({ email, password }) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    throwAuthError(error)
    return data
  },

  async signUp({ name, email, password }) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { displayName: name } },
    })
    throwAuthError(error)
    return data
  },

  async signInWithGoogle(redirectTo) {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo },
    })
    throwAuthError(error)
    return data
  },
}
