"use client";

import { getCableComponent, getCableMetadata, isCableOptimized } from ".";
import type {
  ConfiguratorState,
  Cable,
  Comb,
  Connector,
} from "@/types/configurator";

interface DynamicCableProps {
  config: ConfiguratorState;
  onPartSelect?: (partId: string) => void;
  onWireCountUpdate?: (count: number) => void;
  cables?: Cable[];
  combs?: Comb[];
  connectors?: Connector[];
  onLoad?: () => void;
}

export const DynamicCable = ({ config, ...rest }: DynamicCableProps) => {
  const CableComponent = getCableComponent(config.selectedCableOption ?? "");
  const metadata = getCableMetadata(config.selectedCableOption ?? "");
  const isOptimized = isCableOptimized(config.selectedCableOption ?? "");

  if (!CableComponent) {
    console.warn(
      "⚠️ No cable component found for:",
      config.selectedCableOption
    );
    return null;
  }

  console.log(
    `[v0] Loading ${isOptimized ? "optimized" : "legacy"} component for ${
      config.selectedCableOption
    }`
  );

  if (metadata) {
    console.log(`[v0] Cable metadata:`, {
      wireCount: metadata.wireCount,
      cableType: metadata.cableType,
      modelSize: metadata.modelSize,
      features: metadata.supportedFeatures,
    });
  }

  return <CableComponent config={config} {...rest} />;
};
