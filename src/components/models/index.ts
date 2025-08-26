import type React from "react"
import { Opt_24pinEx } from "./Opt_24pinEx"
import { Opt_4pinEx } from "./Opt_4pinEx/index"
import { Opt_888pinEx } from "./Opt_888pinEx"
import { Opt_88pcipinEx } from "./Opt_88pcipinEx"
import { Opt_88epspinEx } from "./Opt_88epspinEx"
import { Opt_68pinEx } from "./Opt_68pinEx"
import { Opt_48pinEx } from "./Opt_48pinEx"
import { Opt_8pcipinEx } from "./Opt_8pcipinEx"
import { Opt_8epspinEx } from "./Opt_8epspinEx"
import { Opt_44pinEx } from "./Opt_44pinEx"
import { Opt_6pinEx } from "./Opt_6pinEx"

import { Opt_24pinFL } from "./Opt_24pinFL"
import { Opt_888pinFL } from "./Opt_888pinFL"
import { Opt_886pinFL } from "./Opt_886pinFL"
import { Opt_88epspinFL } from "./Opt_88epspinFL"
import { Opt_88pcipinFL } from "./Opt_88pcipinFL"
import { Opt_48pinFL } from "./Opt_48pinFL"
import { Opt_8pcipinFL } from "./Opt_8pcipinFL"
import { Opt_8epspinFL } from "./Opt_8epspinFL"
import { Opt_6pinFL } from "./Opt_6pinFL"
import { Opt_4pinFL } from "./Opt_4pinFL"

import { Opt_sata } from "./Opt_sata"
import { Opt_molex } from "./Opt_molex"

import { useGLTF } from "@react-three/drei"

export interface CableComponentMetadata {
  component: React.ComponentType<any>
  isOptimized: boolean
  wireCount: number
  cableType: "extension" | "fullLength"
  modelSize: "small" | "medium" | "large"
  supportedFeatures: string[]
  modelPath: string // Added model path for caching
  priority: number // Added priority for preloading
}

export const cableRegistry: Record<string, CableComponentMetadata> = {
  Opt_24pinEx_e: {
    component: Opt_24pinEx,
    isOptimized: false,
    wireCount: 12,
    cableType: "extension",
    modelSize: "large",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/extension-glb/Opt_24pinEx_e.glb",
    priority: 2,
  },
  Opt_4pinEx_e: {
    component: Opt_4pinEx,
    isOptimized: true,
    wireCount: 2,
    cableType: "extension",
    modelSize: "small",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/extension-glb/Opt_4pinEx_e.glb",
    priority: 1,
  },
  Opt_888pinEx_e: {
    component: Opt_888pinEx,
    isOptimized: true,
    wireCount: 8,
    cableType: "extension",
    modelSize: "large",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/extension-glb/Opt_888pinEx_e.glb",
    priority: 3,
  },
  Opt_88pcipinEx_e: {
    component: Opt_88pcipinEx,
    isOptimized: true,
    wireCount: 8,
    cableType: "extension",
    modelSize: "large",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/extension-glb/Opt_88pcipinEx_e.glb",
    priority: 3,
  },
  Opt_88epspinEx_e: {
    component: Opt_88epspinEx,
    isOptimized: true,
    wireCount: 8,
    cableType: "extension",
    modelSize: "large",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/extension-glb/Opt_88epspinEx_e.glb",
    priority: 3,
  },
  Opt_68pinEx_e: {
    component: Opt_68pinEx,
    isOptimized: true,
    wireCount: 6,
    cableType: "extension",
    modelSize: "medium",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/extension-glb/Opt_68pinEx_e.glb",
    priority: 4,
  },
  Opt_48pinEx_e: {
    component: Opt_48pinEx,
    isOptimized: true,
    wireCount: 4,
    cableType: "extension",
    modelSize: "medium",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/extension-glb/Opt_48pinEx_e.glb",
    priority: 4,
  },
  Opt_8pcipinEx_e: {
    component: Opt_8pcipinEx,
    isOptimized: true,
    wireCount: 8,
    cableType: "extension",
    modelSize: "medium",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/extension-glb/Opt_8pcipinEx_e.glb",
    priority: 4,
  },
  Opt_8epspinEx_e: {
    component: Opt_8epspinEx,
    isOptimized: true,
    wireCount: 8,
    cableType: "extension",
    modelSize: "medium",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/extension-glb/Opt_8epspinEx_e.glb",
    priority: 4,
  },
  Opt_44pinEx_e: {
    component: Opt_44pinEx,
    isOptimized: true,
    wireCount: 4,
    cableType: "extension",
    modelSize: "small",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/extension-glb/Opt_44pinEx_e.glb",
    priority: 5,
  },
  Opt_6pinEx_e: {
    component: Opt_6pinEx,
    isOptimized: true,
    wireCount: 6,
    cableType: "extension",
    modelSize: "small",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/extension-glb/Opt_6pinEx_e.glb",
    priority: 5,
  },

  Opt_24pinFL_e: {
    component: Opt_24pinFL,
    isOptimized: true,
    wireCount: 24,
    cableType: "fullLength",
    modelSize: "large",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/full-glb/Opt_24pinFL_e.glb",
    priority: 2,
  },
  Opt_888pinFL_e: {
    component: Opt_888pinFL,
    isOptimized: true,
    wireCount: 8,
    cableType: "fullLength",
    modelSize: "large",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/full-glb/Opt_888pinFL_e.glb",
    priority: 3,
  },
  Opt_886pinFL_e: {
    component: Opt_886pinFL,
    isOptimized: true,
    wireCount: 8,
    cableType: "fullLength",
    modelSize: "large",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/full-glb/Opt_886pinFL_e.glb",
    priority: 3,
  },
  Opt_88epspinFL_e: {
    component: Opt_88epspinFL,
    isOptimized: true,
    wireCount: 8,
    cableType: "fullLength",
    modelSize: "large",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/full-glb/Opt_88epspinFL_e.glb",
    priority: 3,
  },
  Opt_88pcipinFL_e: {
    component: Opt_88pcipinFL,
    isOptimized: true,
    wireCount: 8,
    cableType: "fullLength",
    modelSize: "large",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/full-glb/Opt_88pcipinFL_e.glb",
    priority: 3,
  },
  Opt_48pinFL_e: {
    component: Opt_48pinFL,
    isOptimized: true,
    wireCount: 4,
    cableType: "fullLength",
    modelSize: "medium",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/full-glb/Opt_48pinFL_e.glb",
    priority: 4,
  },
  Opt_8pcipinFL_e: {
    component: Opt_8pcipinFL,
    isOptimized: true,
    wireCount: 8,
    cableType: "fullLength",
    modelSize: "medium",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/full-glb/Opt_8pcipinFL_e.glb",
    priority: 4,
  },
  Opt_8epspinFL_e: {
    component: Opt_8epspinFL,
    isOptimized: true,
    wireCount: 8,
    cableType: "fullLength",
    modelSize: "medium",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/full-glb/Opt_8epspinFL_e.glb",
    priority: 4,
  },
  Opt_6pinFL_e: {
    component: Opt_6pinFL,
    isOptimized: true,
    wireCount: 6,
    cableType: "fullLength",
    modelSize: "small",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/full-glb/Opt_6pinFL_e.glb",
    priority: 5,
  },
  Opt_4pinFL_e: {
    component: Opt_4pinFL,
    isOptimized: true,
    wireCount: 4,
    cableType: "fullLength",
    modelSize: "small",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/full-glb/Opt_4pinFL_e.glb",
    priority: 5,
  },

  Opt_sata_e: {
    component: Opt_sata,
    isOptimized: true,
    wireCount: 5,
    cableType: "fullLength",
    modelSize: "small",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/full-glb/Opt_sata_e.glb",
    priority: 6,
  },
  Opt_molex_e: {
    component: Opt_molex,
    isOptimized: true,
    wireCount: 4,
    cableType: "fullLength",
    modelSize: "small",
    supportedFeatures: ["wires", "connectors", "combs", "colors"],
    modelPath: "/models/full-glb/Opt_molex_e.glb",
    priority: 6,
  },
}

export const getCableComponent = (modelName: string) => {
  return cableRegistry[modelName]?.component || null
}

export const isCableOptimized = (modelName: string) => {
  return cableRegistry[modelName]?.isOptimized || false
}

export const getCableMetadata = (modelName: string) => {
  return cableRegistry[modelName] || null
}

export const getOptimizedCables = () => {
  return Object.entries(cableRegistry)
    .filter(([_, metadata]) => metadata.isOptimized)
    .map(([modelName]) => modelName)
}

export const getCablesByType = (cableType: "extension" | "fullLength") => {
  return Object.entries(cableRegistry)
    .filter(([_, metadata]) => metadata.cableType === cableType)
    .map(([modelName]) => modelName)
}

export const registerCableComponent = (modelName: string, metadata: CableComponentMetadata) => {
  cableRegistry[modelName] = metadata
  console.log(`[v0] Registered cable component: ${modelName} (optimized: ${metadata.isOptimized})`)
}

export const preloadHighPriorityModels = () => {
  const highPriorityModels = Object.entries(cableRegistry)
    .filter(([_, metadata]) => metadata.priority <= 3)
    .sort(([, a], [, b]) => a.priority - b.priority)
    .map(([_, metadata]) => metadata.modelPath)

  console.log(`[v0] Preloading ${highPriorityModels.length} high-priority models`)

  highPriorityModels.forEach((path) => {
    useGLTF.preload(path)
  })
}

export const getModelsByPriority = (maxPriority = 5) => {
  return Object.entries(cableRegistry)
    .filter(([_, metadata]) => metadata.priority <= maxPriority)
    .sort(([, a], [, b]) => a.priority - b.priority)
    .map(([modelName, metadata]) => ({ modelName, ...metadata }))
}
