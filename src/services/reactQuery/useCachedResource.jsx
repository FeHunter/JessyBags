import { useQuery } from '@tanstack/react-query'
import { fetchResource } from './fetchResource'
import { CallRPCFunction } from './fetchRPC'

const TIME = 20 // Minutes

const refet_options = {
  refetchOnWindowFocus: false,
  refetchOnMount: false,
  refetchIntervalInBackground: false,
  refetchOnReconnect: false,
}

export const useCachedResource = (resource) => {
  return useQuery({
    queryKey: [resource],
    queryFn: () => fetchResource(resource),
    staleTime: 1000 * 60 * (TIME),
    ...refet_options
  })
}

export const useCachedRPC = (resource, customTimeCache) => {
  return useQuery({
    queryKey: [resource],
    queryFn: () => CallRPCFunction(resource),
    staleTime: 1000 * 60 * (customTimeCache || TIME),
    ...refet_options
  })
}