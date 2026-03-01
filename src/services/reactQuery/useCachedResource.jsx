import { useQuery } from '@tanstack/react-query'
import { fetchResource } from './fetchResource'
import { CallRPCFunction } from './fetchRPC'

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