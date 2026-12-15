import { useQuery } from '@tanstack/react-query'
import { Navigate, useLocation } from 'react-router-dom'
import { useCurrentUser } from '../../features/customers/auth'
import { adminAccessRepository } from '../../features/admin/dashboard/data/AdminAccessRepository'
import { paths } from './paths'

export function RequireAdmin({ children }) {
  const location = useLocation()
  const session = useCurrentUser()
  const permission = useQuery({
    queryKey: ['admin', 'permission', session.data?.id],
    queryFn: () => adminAccessRepository.verifyPermission(session.data.email),
    enabled: Boolean(session.data?.email),
    staleTime: 60_000,
  })

  if (session.isLoading || (session.data && permission.isLoading)) return <p role="status">Verificando permissão…</p>
  if (session.error || permission.error) return <p role="alert">Não foi possível validar seu acesso. Tente novamente.</p>
  if (!session.data) return <Navigate to={paths.login} replace state={{ from: location }} />
  if (!permission.data) return <Navigate to={paths.home} replace />
  return children
}
