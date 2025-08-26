"use client";

import { useState, useEffect } from "react";
import { Scene3D } from "./Scene3D";
import { ConfigPanelV2 } from "./ConfigPanel";
import {
  type ConfiguratorState,
  defaultExtensionConfig,
  defaultFullLengthConfig,
  type Cable,
  type Comb,
  type Connector,
} from "../../types/configurator";

import { useGLBModelCache } from "@/hooks/useGLBModelCache"; // GLB
import { useOptimizedCableData } from "@/hooks/useOptimizedCableData";
import { isCableOptimized } from "../models";

export const CableConfigurator = () => {
  const [config, setConfig] = useState<ConfiguratorState>(
    defaultExtensionConfig
  );
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [isSceneLoaded, setIsSceneLoaded] = useState(false);
  const [performanceMetrics, setPerformanceMetrics] = useState({
    loadTime: 0,
    renderTime: 0,
    memoryUsage: 0,
    isOptimized: false,
  });

  const {
    cables,
    combs,
    connectors,
    isLoading: dataLoading,
  } = useOptimizedCableData();

  const { isLoading: glbLoading, getModel: getGLBModel } = useGLBModelCache({
    cables,
  });

  const modelsLoading = glbLoading;

  const handleWireCountUpdate = (count: number) => {
    setConfig((prev) => ({
      ...prev,
      wireCount: count,
      cableColors: Array.from(
        { length: count },
        (_, i) => prev.cableColors[i] || { hex: "#00ff00", pattern: "solid" }
      ),
    }));
  };

  // Price calculation
  const calculatePrice = (
    config: ConfiguratorState,
    cables: Cable[],
    combs: Comb[],
    connectors: Connector[]
  ): number => {
    let totalPrice = 0;

    // Find selected cable by model
    const selectedCable = cables.find(
      (c) => c.modelName === config.selectedCableOption
    );

    if (selectedCable) {
      if (selectedCable.type === "extension") {
        // Direct price
        totalPrice += selectedCable.price;
      } else {
        // Full-length: must pick option by length
        const selectedOption = selectedCable.options.find(
          (opt) => `${opt.length}` === config.cableLength.replace("in", "")
        );
        if (selectedOption) {
          totalPrice += selectedOption.price;
        }
      }
    }

    // Comb price (quantity matters)
    const selectedComb = combs.find((c) => c.type === config.combType);
    if (selectedComb) {
      totalPrice += selectedComb.price * config.combQuantity;
    }

    // Connector price
    const selectedConnector = connectors.find(
      (c) => c.type === config.connectorOrientation
    );
    if (selectedConnector) {
      totalPrice += selectedConnector.price;
    }

    return totalPrice;
  };

  const [price, setPrice] = useState(0);

  useEffect(() => {
    if (config.cableType === "extension") {
      setConfig((prev) => ({
        ...defaultExtensionConfig,
        // preserve shared fields if you want
        powerSupplyBrand: prev.powerSupplyBrand,
        powerSupplySeries: prev.powerSupplySeries,
        motherboard: prev.motherboard,
      }));
    } else if (config.cableType === "fullLength") {
      setConfig((prev) => ({
        ...defaultFullLengthConfig,
        powerSupplyBrand: prev.powerSupplyBrand,
        powerSupplySeries: prev.powerSupplySeries,
        motherboard: prev.motherboard,
      }));
    }
  }, [config.cableType]);

  useEffect(() => {
    setPrice(calculatePrice(config, cables, combs, connectors));
  }, [config, cables, combs, connectors]);

  useEffect(() => {
    const isOptimized = isCableOptimized(config.selectedCableOption);
    setPerformanceMetrics((prev) => ({
      ...prev,
      isOptimized,
      loadTime: 0,
    }));

    const measureMemory = () => {
      if ("memory" in performance) {
        const memInfo = (performance as any).memory;
        setPerformanceMetrics((prev) => ({
          ...prev,
          memoryUsage: memInfo.usedJSHeapSize / 1024 / 1024,
        }));
      }
    };

    const timer = setTimeout(measureMemory, 1000);
    return () => clearTimeout(timer);
  }, [config.selectedCableOption]);

  const handlePartSelect = (partId: string) => {
    setSelectedPart(partId);
  };

  const handleSceneLoaded = () => {
    const loadTime = performance.now();
    setPerformanceMetrics((prev) => ({
      ...prev,
      loadTime,
      renderTime: loadTime,
    }));
    setIsSceneLoaded(true);
  };

  return (
    <div className="min-h-screen bg-gradient-surface">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Custom Cable Configurator
          </h1>
          <p className="text-muted-foreground text-lg">
            Design your perfect custom power supply cable
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 3D Viewer */}
          <div className="lg:col-span-2">
            <div className="sticky top-8">
              <div className="bg-surface-elevated rounded-xl shadow-panel p-4 relative">
                {(modelsLoading || dataLoading || !isSceneLoaded) && (
                  <div className="absolute inset-0 flex items-center justify-center bg-surface-elevated/80 z-10">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-tech-blue"></div>
                      <p className="mt-2 text-muted-foreground">
                        Loading 3D Scene...
                      </p>
                      {performanceMetrics.loadTime > 0 && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Load time: {performanceMetrics.loadTime.toFixed(0)}ms
                        </p>
                      )}
                    </div>
                  </div>
                )}
                <div className="aspect-[4/3] w-full">
                  <Scene3D
                    config={config}
                    onPartSelect={handlePartSelect}
                    onWireCountUpdate={handleWireCountUpdate}
                    cables={cables}
                    combs={combs}
                    connectors={connectors}
                    onSceneLoaded={handleSceneLoaded}
                  />
                </div>
                {selectedPart && (
                  <div className="mt-4 p-3 bg-tech-blue-light rounded-lg">
                    <p className="text-sm font-medium">
                      Selected:{" "}
                      <span className="text-tech-blue">{selectedPart}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Click on different parts to configure their colors and
                      properties
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Config Panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <ConfigPanelV2
                config={config}
                onConfigChange={setConfig}
                price={price}
                selectedPart={selectedPart}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
