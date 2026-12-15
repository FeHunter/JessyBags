import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { GetUser } from '../../../../services/supabase/supabaseSiteAction'
import { favoritesRepository } from '../data/FavoritesRepository'
import { filterFavorites } from '../model/filterFavorites'

export function useFavoritesViewModel() {
  const userQuery = GetUser()
  const user = userQuery.data
  const favoritesQuery = useQuery({
    queryKey: ['favorites', user?.id],
    queryFn: () => favoritesRepository.getForUser(user.id),
    enabled: Boolean(user?.id),
  })
  const [searchTerm, setSearchTerm] = useState('')
  const products = useMemo(() => filterFavorites(favoritesQuery.data, searchTerm), [favoritesQuery.data, searchTerm])

  return {
    user,
    products,
    searchTerm,
    isLoading: userQuery.isLoading || (Boolean(user) && favoritesQuery.isLoading),
    error: userQuery.error || favoritesQuery.error,
    setSearchTerm,
  }
}
