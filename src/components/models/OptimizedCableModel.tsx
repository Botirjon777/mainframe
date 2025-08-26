"use client";

import type React from "react";

import { Suspense, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";
import type { ConfiguratorState } from "@/types/configurator";

import { Opt_24pinEx } from "./Opt_24pinEx";
import { Opt_4pinEx } from "./Opt_4pinEx";
import { Opt_4pinFL } from "./Opt_4pinFL";

// Extension cables
import { Opt_888pinEx } from "./Opt_888pinEx";
import { Opt_88pcipinEx } from "./Opt_88pcipinEx";
import { Opt_88epspinEx } from "./Opt_88epspinEx";
import { Opt_68pinEx } from "./Opt_68pinEx";
import { Opt_48pinEx } from "./Opt_48pinEx";
import { Opt_8pcipinEx } from "./Opt_8pcipinEx";
import { Opt_8epspinEx } from "./Opt_8epspinEx";
import { Opt_44pinEx } from "./Opt_44pinEx";
import { Opt_6pinEx } from "./Opt_6pinEx";

// Full length cables
import { Opt_24pinFL } from "./Opt_24pinFL";
import { Opt_888pinFL } from "./Opt_888pinFL";
import { Opt_886pinFL } from "./Opt_886pinFL";
import { Opt_88epspinFL } from "./Opt_88epspinFL";
import { Opt_88pcipinFL } from "./Opt_88pcipinFL";
import { Opt_48pinFL } from "./Opt_48pinFL";
import { Opt_8pcipinFL } from "./Opt_8pcipinFL";
import { Opt_8epspinFL } from "./Opt_8epspinFL";
import { Opt_6pinFL } from "./Opt_6pinFL";

// Special cables
import { Opt_sata } from "./Opt_sata";
import { Opt_molex } from "./Opt_molex";

interface OptimizedCableModelProps {
  config: ConfiguratorState;
  onPartSelect?: (partId: string) => void;
  onWireCountUpdate?: (count: number) => void;
  onLoad?: () => void;
}

const optimizedCableRegistry: Record<string, React.ComponentType<any>> = {
  // Extension cables
  Opt_4pinEx_e: Opt_4pinEx,
  Opt_24pinEx_e: Opt_24pinEx,
  Opt_888pinEx_e: Opt_888pinEx,
  Opt_88pcipinEx_e: Opt_88pcipinEx,
  Opt_88epspinEx_e: Opt_88epspinEx,
  Opt_68pinEx_e: Opt_68pinEx,
  Opt_48pinEx_e: Opt_48pinEx,
  Opt_8pcipinEx_e: Opt_8pcipinEx,
  Opt_8epspinEx_e: Opt_8epspinEx,
  Opt_44pinEx_e: Opt_44pinEx,
  Opt_6pinEx_e: Opt_6pinEx,

  // Full length cables
  Opt_4pinFL_e: Opt_4pinFL,
  Opt_24pinFL_e: Opt_24pinFL,
  Opt_888pinFL_e: Opt_888pinFL,
  Opt_886pinFL_e: Opt_886pinFL,
  Opt_88epspinFL_e: Opt_88epspinFL,
  Opt_88pcipinFL_e: Opt_88pcipinFL,
  Opt_48pinFL_e: Opt_48pinFL,
  Opt_8pcipinFL_e: Opt_8pcipinFL,
  Opt_8epspinFL_e: Opt_8epspinFL,
  Opt_6pinFL_e: Opt_6pinFL,

  // Special cables
  Opt_sata_e: Opt_sata,
  Opt_molex_e: Opt_molex,
};

const CableLoadingFallback = () => (
  <group>
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#666666" transparent opacity={0.3} />
    </mesh>
  </group>
);

export const OptimizedCableModel = ({
  config,
  onPartSelect,
  onWireCountUpdate,
  onLoad,
}: OptimizedCableModelProps) => {
  const { data: cables = [], isLoading: cablesLoading } = useQuery({
    queryKey: ["cables"],
    queryFn: () => apiClient.getCables({ active: true }),
    select: (res) => res.data.cables,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });

  const { data: combs = [], isLoading: combsLoading } = useQuery({
    queryKey: ["combs"],
    queryFn: () => apiClient.getCombs({ active: true }),
    select: (res) => res.data.combs,
    staleTime: 5 * 60 * 1000,
  });

  const { data: connectors = [], isLoading: connectorsLoading } = useQuery({
    queryKey: ["connectors"],
    queryFn: () => apiClient.getConnectors({ active: true }),
    select: (res) => res.data.connectors,
    staleTime: 5 * 60 * 1000,
  });

  const CableComponent = useMemo(() => {
    const selectedCableOption = config.selectedCableOption;

    // Check if we have an optimized component for this cable type
    if (optimizedCableRegistry[selectedCableOption]) {
      return optimizedCableRegistry[selectedCableOption];
    }

    // Fallback to generic component (could be the old CableModel)
    return null;
  }, [config.selectedCableOption]);

  if (cablesLoading || combsLoading || connectorsLoading) {
    return <CableLoadingFallback />;
  }

  if (!CableComponent) {
    console.warn(
      `No optimized component found for cable type: ${config.selectedCableOption}`
    );
    return (
      <group>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2, 0.5, 0.5]} />
          <meshStandardMaterial color="#ff6b6b" />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>
    );
  }

  return (
    <Suspense fallback={<CableLoadingFallback />}>
      <CableComponent
        config={config}
        onPartSelect={onPartSelect}
        onWireCountUpdate={onWireCountUpdate}
        cables={cables}
        combs={combs}
        connectors={connectors}
        onLoad={onLoad}
      />
    </Suspense>
  );
};

export const registerCableComponent = (
  cableType: string,
  component: React.ComponentType<any>
) => {
  optimizedCableRegistry[cableType] = component;
};

export const getAvailableCableTypes = () => {
  return Object.keys(optimizedCableRegistry);
};

export const isCableTypeOptimized = (cableType: string) => {
  return cableType in optimizedCableRegistry;
};
