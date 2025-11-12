import { useQuery } from "@tanstack/react-query"
import { apiClient } from "./axios-client"

export const useSalesData = (period: string) => {
  return useQuery({
    queryKey: ["sales", period],
    queryFn: async () => {
      const { data } = await apiClient.get(`/sales?period=${period}`)
      return data
    },
  })
}

export const useTenantsData = () => {
  return useQuery({
    queryKey: ["tenants"],
    queryFn: async () => {
      const { data } = await apiClient.get("/tenants")
      return data
    },
  })
}

export const useStoresData = () => {
  return useQuery({
    queryKey: ["stores"],
    queryFn: async () => {
      const { data } = await apiClient.get("/stores")
      return data
    },
  })
}
