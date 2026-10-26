import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { useCurrentUser } from '../../auth'
import { adminAccessRepository } from '../../../admin/dashboard/data/AdminAccessRepository'
import { paths } from '../../../../app/router/paths'
import { accountRepository } from '../data/AccountRepository'

export function useAccountViewModel() {
  const userQuery = useCurrentUser()
  const user = userQuery.data
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [dialog, setDialog] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const permissionQuery = useQuery({
    queryKey: ['admin', 'permission', user?.id],
    queryFn: () => adminAccessRepository.verifyPermission(user.email),
    enabled: Boolean(user?.email),
    staleTime: 60_000,
  })

  const refreshUser = async () => queryClient.invalidateQueries({ queryKey: ['user'] })
  const profileMutation = useMutation({
    mutationFn: accountRepository.saveProfile,
    onSuccess: async () => {
      await refreshUser()
      setDialog(null)
      setFeedback({ type: 'success', message: 'Perfil atualizado.' })
    },
    onError: error => setFeedback({ type: 'error', message: error.message }),
  })
  const addressMutation = useMutation({
    mutationFn: accountRepository.saveAddress,
    onSuccess: async () => {
      await refreshUser()
      setDialog(null)
      setFeedback({ type: 'success', message: 'Endereço atualizado.' })
    },
    onError: error => setFeedback({ type: 'error', message: error.message }),
  })

  const signOut = async () => {
    setFeedback(null)
    try {
      await accountRepository.signOut()
      localStorage.removeItem('local_user')
      queryClient.setQueryData(['user'], null)
      navigate(paths.home)
    } catch (error) {
      setFeedback({ type: 'error', message: error.message })
    }
  }

  return {
    user,
    address: user?.profile?.address || null,
    profile: user?.profile?.profile || null,
    isAdmin: Boolean(permissionQuery.data),
    isLoading: userQuery.isLoading,
    isAdminLoading: permissionQuery.isLoading,
    error: userQuery.error,
    feedback,
    dialog,
    isSaving: profileMutation.isPending || addressMutation.isPending,
    openProfileEditor: () => { setFeedback(null); setDialog('profile') },
    openAddressEditor: () => { setFeedback(null); setDialog('address') },
    closeDialog: () => setDialog(null),
    saveProfile: values => profileMutation.mutate(values),
    saveAddress: values => addressMutation.mutate(values),
    signOut,
    retrySession: userQuery.refetch,
  }
}
