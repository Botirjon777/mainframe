"use client"

import { useState, useEffect } from "react"
import { useGLTF } from "@react-three/drei"
import * as THREE from "three"
import type { Cable } from "@/types/configurator"

interface ModelCacheEntry {
  model: THREE.Object3D
  loaded: boolean
  error?: string
}

interface ModelCache {
  [modelName: string]: ModelCacheEntry
}

interface UseGLBModelCacheProps {
  cables: Cable[]
}

export const useGLBModelCache = ({ cables }: UseGLBModelCacheProps) => {
  const [cache, setCache] = useState<ModelCache>({})
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)

  // Filter extension cables
  const extensionCables = cables.filter(cable => cable.type === "extension")
  const modelPaths = extensionCables.map(cable => `/models/extension-glb/${cable.modelName}.glb`)

  // Pick one active model (for now)
  const activeModel = extensionCables.find(cable => cable.modelName === "Opt_4pinEx_e")
  const modelPath = activeModel ? `/models/extension-glb/${activeModel.modelName}.glb` : null

  // Load via drei
  const loadedGLTF = useGLTF(modelPath || "/models/extension-glb/Opt_4pinEx_e.glb")

  useEffect(() => {
    if (!activeModel || !loadedGLTF?.scene) return

    try {
      const clonedScene = loadedGLTF.scene.clone(true) // deep clone
      setCache(prev => ({
        ...prev,
        [activeModel.modelName]: {
          model: clonedScene,
          loaded: true,
        },
      }))
      setIsLoading(false)
      setLoadingProgress(100)
      console.log(`[GLBModelCache] ${activeModel.modelName} cached successfully`)
    } catch (error) {
      console.error(`[GLBModelCache] Error caching ${activeModel.modelName}:`, error)
      setCache(prev => ({
        ...prev,
        [activeModel.modelName]: {
          model: loadedGLTF.scene,
          loaded: false,
          error: `Failed to cache ${activeModel.modelName}`,
        },
      }))
      setIsLoading(false)
    }
  }, [loadedGLTF, activeModel])

  const getModel = (modelName: string): THREE.Object3D | null => {
    const cacheEntry = cache[modelName]
    if (cacheEntry && cacheEntry.loaded) {
      return cacheEntry.model.clone(true) // fresh clone
    }
    return null
  }

  const preloadModel = async (modelName: string) => {
    if (cache[modelName]) return
    try {
      // Simple stub, since useGLTF needs to be used inside a component
      setCache(prev => ({
        ...prev,
        [modelName]: {
          model: new THREE.Group(), // placeholder
          loaded: false,
          error: "Dynamic GLB preload not implemented",
        },
      }))
    } catch (error) {
      console.error(`[GLBModelCache] Error preloading ${modelName}:`, error)
    }
  }

  return {
    cache,
    isLoading,
    loadingProgress,
    getModel,
    preloadModel,
    isModelLoaded: (modelName: string) => cache[modelName]?.loaded || false,
  }
}

// drei cache helper (optional, avoids re-downloading same .glb)
useGLTF.preload("/models/extension/Opt_4pinEx_e.glb")
