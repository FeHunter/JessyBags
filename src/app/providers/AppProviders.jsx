import { QueryClient, QueryClientProvider, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { LookSugestProvider } from '../../contexts/LookSugestContext'
import { supabase } from '../../shared/lib/supabaseClient'

function AuthSessionSync() {
  const queryClient = useQueryClient()

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(() => {
      queueMicrotask(() => queryClient.invalidateQueries({ queryKey: ['user'] }))
    })
    return () => data.subscription.unsubscribe()
  }, [queryClient])

  return null
}

export function AppProviders({ children }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
      mutations: { retry: 0 },
    },
  }))

  return (
    <QueryClientProvider client={queryClient}>
      <AuthSessionSync />
      <LookSugestProvider>{children}</LookSugestProvider>
    </QueryClientProvider>
  )
}
