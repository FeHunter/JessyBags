import { useQuery } from '@tanstack/react-query'
import { fetchResource } from './fetchResource'
import { CallRPCFunction } from './fetchRPC'
import { SelectOnTableWhere } from '../supabase/supabaseActions'

const TIME = 30 // Minutes

const refet_options = {
  refetchOnWindowFocus: false,
  refetchOnMount: false,
  refetchIntervalInBackground: false,
  refetchOnReconnect: false,
  gcTime: 1000 * 60 * 60, // 1h
  retry: 1
}

export const useCachedResource = (resource) => {
  return useQuery({
    queryKey: ['resource', resource],
    queryFn: () => fetchResource(resource),
    staleTime: 1000 * 60 * TIME,
    enabled: !!resource,
    ...refet_options
  })
}

export const useCachedRPC = (resource, customTimeCache) => {
  return useQuery({
    queryKey: ['resource', resource],
    queryFn: () => CallRPCFunction(resource),
    staleTime: 1000 * 60 * (customTimeCache || TIME),
    enabled: !!resource,
    ...refet_options
  })
}

export const useCachedResourceFrontTableSelect = (resource, tableName = '', select = '', eqColumn = '', eqValue = '', single = true) => {
  // To fronend consulting tables with RLS
  return useQuery({
    queryKey: ['resource', resource],
    queryFn: async () => {
      const data = await SelectOnTableWhere(tableName, select, eqColumn, eqValue, single)
      return data
    },
    staleTime: 1000 * 60 * TIME,
    enabled: !!resource,
    ...refet_options
  })
}