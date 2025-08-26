import { useQuery } from "@tanstack/react-query"
import { apiClient } from "@/lib/api"
import { getCableMetadata, getOptimizedCables } from "@/components/models"

export const useOptimizedCableData = () => {
  const optimizedCableTypes = getOptimizedCables()

  /** --- Cables --- */
  const { data: cables = [], isLoading: cablesLoading } = useQuery({
    queryKey: ["cables", "optimized"],
    queryFn: () => apiClient.getCables({ active: true }),
    select: (res) => {
      const allCables = res.data.cables
      const optimizedCables = allCables.filter((cable) =>
        optimizedCableTypes.includes(cable.modelName)
      )
      const legacyCables = allCables.filter(
        (cable) => !optimizedCableTypes.includes(cable.modelName)
      )

      return [...optimizedCables, ...legacyCables]
    },
    staleTime: 0,              // ✅ always stale → refetch immediately
    gcTime: 0,                 // ✅ don't keep cached
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  })

  /** --- Combs --- */
  const { data: combs = [], isLoading: combsLoading } = useQuery({
    queryKey: ["combs"],
    queryFn: () => apiClient.getCombs({ active: true }),
    select: (res) => res.data.combs,
    staleTime: 0,
    gcTime: 0,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  })

  /** --- Connectors --- */
  const { data: connectors = [], isLoading: connectorsLoading } = useQuery({
    queryKey: ["connectors"],
    queryFn: () => apiClient.getConnectors({ active: true }),
    select: (res) => res.data.connectors,
    staleTime: 0,
    gcTime: 0,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  })

  /** --- Recommendations --- */
  const getCableRecommendations = (cableType: "extension" | "fullLength") => {
    return cables
      .filter((cable) => {
        const metadata = getCableMetadata(cable.modelName)
        return metadata?.cableType === cableType
      })
      .sort((a, b) => {
        const aOptimized = optimizedCableTypes.includes(a.modelName)
        const bOptimized = optimizedCableTypes.includes(b.modelName)

        if (aOptimized && !bOptimized) return -1
        if (!aOptimized && bOptimized) return 1
        return 0
      })
  }

  return {
    cables,
    combs,
    connectors,
    isLoading: cablesLoading || combsLoading || connectorsLoading,
    getCableRecommendations,
    optimizedCableTypes,
  }
}
