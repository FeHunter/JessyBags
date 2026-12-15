import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router-dom'
import { authRepository } from '../data/SupabaseAuthRepository'
import { hasValidationErrors, validateLogin, validateRegistration } from '../model/validation'
import { paths } from '../../../../app/router/paths'

export function useAuthViewModel() {
  const navigate = useNavigate()
  const location = useLocation()
  const queryClient = useQueryClient()
  const [mode, setMode] = useState('login')
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [fieldErrors, setFieldErrors] = useState({})
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const returnPath = location.state?.from?.pathname
  const destination = returnPath?.startsWith('/') && !returnPath.startsWith('//')
    ? `${returnPath}${location.state.from.search || ''}${location.state.from.hash || ''}`
    : paths.account

  const updateField = (field, value) => {
    setValues(current => ({ ...current, [field]: value }))
    setFieldErrors(current => ({ ...current, [field]: '' }))
    setError('')
    setNotice('')
  }

  const submit = async (event) => {
    event.preventDefault()
    const errors = mode === 'login' ? validateLogin(values) : validateRegistration(values)
    setFieldErrors(errors)
    setError('')
    setNotice('')
    if (hasValidationErrors(errors)) return

    setIsSubmitting(true)
    try {
      if (mode === 'login') {
        await authRepository.signInWithPassword(values)
        await queryClient.invalidateQueries({ queryKey: ['user'] })
        navigate(destination, { replace: true })
      } else {
        const result = await authRepository.signUp(values)
        if (result.session) {
          await queryClient.invalidateQueries({ queryKey: ['user'] })
          navigate(destination, { replace: true })
        } else {
          setNotice('Cadastro iniciado. Verifique seu e-mail para confirmar a conta antes de entrar.')
        }
      }
    } catch (submitError) {
      setError(submitError.message || 'Não foi possível concluir a solicitação. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const signInWithGoogle = async () => {
    setIsSubmitting(true)
    setError('')
    try {
      await authRepository.signInWithGoogle(`${window.location.origin}${paths.account}`)
    } catch (oauthError) {
      setError(oauthError.message || 'Não foi possível entrar com Google. Tente novamente.')
      setIsSubmitting(false)
    }
  }

  const changeMode = (nextMode) => {
    setMode(nextMode)
    setFieldErrors({})
    setError('')
    setNotice('')
  }

  return {
    mode,
    values,
    fieldErrors,
    error,
    notice,
    isSubmitting,
    updateField,
    submit,
    signInWithGoogle,
    changeMode,
  }
}
