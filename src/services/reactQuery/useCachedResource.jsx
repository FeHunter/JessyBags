import { useQuery } from '@tanstack/react-query'
import { fetchResource } from './fetchResource'
import { CallRPCFunction } from './fetchRPC'
import { SelectOnTableWhere } from '../supabase/supabaseActions'
import { AdminCallEdgeFunctionActions } from '../supabase/supabaseEdgeFunctionsCall'
import { number } from 'yup'

const TIME = 30 // Minutes

const refet_options = {
  refetchOnWindowFocus: false,
  refetchOnMount: false,
  refetchIntervalInBackground: false,
  refetchOnReconnect: false,
  gcTime: 1000 * 60 * 60, // 1h
  retry: 1
}

export const useCachedResource = (resource, params, options = {}, staleTime = number) => {
  const defaultEnabled = params ? Object.values(params).every(Boolean) : true
  return useQuery({
    queryKey: ['resource', resource, params],
    queryFn: () => fetchResource(resource, params),
    staleTime: staleTime || (1000 * 60 * TIME),
    enabled: options.enabled ?? defaultEnabled,
    ...refet_options,
    ...options
  })
}

export const useCachedRPC = (resource, customTimeCache, params = {}) => {
  return useQuery({
    queryKey: ['resource', resource],
    queryFn: () => CallRPCFunction(resource, params),
    staleTime: 1000 * 60 * (customTimeCache || TIME),
    enabled: !!resource,
    ...refet_options
  })
}

export const useCachedAdminRPC = ( resource, customTimeCache, user ) => {
  return useQuery({
    queryKey: ['resource', resource],
    queryFn: async () => {
      if (!user?.email) return null
      const res = await AdminCallEdgeFunctionActions( resource, user.email, { email: user.email } )
      return res.data
    },
    staleTime: 1000 * 60 * (customTimeCache || TIME),
    enabled: !!resource && !!user?.email,
    ...refet_options
  })
}

export const useCachedResourceFrontTableSelect = (resource, customTimeCache, tableName = '', select = '', eqColumn = '', eqValue = '', single = true) => {
  // To fronend consulting tables with RLS
  return useQuery({
    queryKey: ['resource', resource],
    queryFn: async () => {
      const data = await SelectOnTableWhere(tableName, select, eqColumn, eqValue, single)
      return data
    },
    staleTime: 1000 * 60 * (customTimeCache || TIME),
    enabled: !!resource,
    ...refet_options
  })
}