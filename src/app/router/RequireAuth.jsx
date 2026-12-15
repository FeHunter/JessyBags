import { Navigate, useLocation } from 'react-router-dom'
import { useCurrentUser } from '../../features/customers/auth'
import { paths } from './paths'

export function RequireAuth({ children }) {
  const location = useLocation()
  const session = useCurrentUser()

  if (session.isLoading) return <p role="status" style={{ minHeight: '40vh', display: 'grid', placeItems: 'center' }}>Verificando sua sessão…</p>
  if (session.error) return <p role="alert" style={{ minHeight: '40vh', display: 'grid', placeItems: 'center' }}>Não foi possível validar sua sessão. Atualize a página e tente novamente.</p>
  if (!session.data) return <Navigate to={paths.login} replace state={{ from: location }} />
  return children
}
