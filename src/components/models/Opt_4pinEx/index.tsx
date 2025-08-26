"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { ConfiguratorState } from "@/types/configurator";
import { createBraidedMaterial } from "../createStripedTexture";

interface Opt4PinExProps {
  config: ConfiguratorState;
  onPartSelect?: (partId: string) => void;
  onLoad?: () => void;
}

export const Opt_4pinEx = ({
  config,
  onPartSelect,
  onLoad,
}: Opt4PinExProps) => {
  const groupRef = useRef<THREE.Group>(null);

  // Store references for dynamic updates
  const [wireMeshes, setWireMeshes] = useState<THREE.Mesh[][]>([]);
  const [combMeshes, setCombMeshes] = useState<THREE.Mesh[]>([]);
  const [combGroups, setCombGroups] = useState<THREE.Object3D[]>([]);
  const [connectorMeshes, setConnectorMeshes] = useState<THREE.Mesh[]>([]);
  const [connectorGroups, setConnectorGroups] = useState<THREE.Object3D[]>([]);

  // Load GLB instead of FBX
  const { scene } = useGLTF("/models/extension-glb/Opt_4pinEx_e.glb");

  // Map comb type -> GLB group name
  const getCombGroupName = (combType: string) => {
    switch (combType) {
      case "stealth":
        return "Opt_Stealth_e";
      case "overkill":
        return "Opt_Overkill_e";
      case "clickwerk":
        return "Opt_Clickwerk_e";
      default:
        return "Opt_Stealth_e";
    }
  };

  // Process GLB once on load
  useEffect(() => {
    if (!scene) return;

    if (groupRef.current) {
      groupRef.current.clear();
      const clonedScene = scene.clone(true);
      groupRef.current.add(clonedScene);

      const wires: THREE.Mesh[][] = [[], []];
      const combs: THREE.Mesh[] = [];
      const combRoots: THREE.Object3D[] = [];
      const connectors: THREE.Mesh[] = [];
      const connectorRoots: THREE.Object3D[] = [];

      clonedScene.traverse((child) => {
        if (!(child instanceof THREE.Object3D)) return;
        const name = child.name;

        // Cable root
        if (name === "Opt_4pinEx_e") {
          child.visible = true;
        } else if (name.includes("pinEx_e") && name !== "Opt_4pinEx_e") {
          child.visible = false;
        }

        // Collect comb groups
        if (
          name === "Opt_Stealth_e" ||
          name === "Opt_Overkill_e" ||
          name === "Opt_Clickwerk_e"
        ) {
          combRoots.push(child);
        }

        // Collect connector groups
        if (name === "Opt_Inside_e" || name === "Opt_Outside_e") {
          connectorRoots.push(child);
        }

        // Mesh classification
        if (child instanceof THREE.Mesh) {
          const meshName = child.name.toLowerCase();

          // Wires
          if (
            meshName.includes("wire01") ||
            child.parent?.name.includes("Wire01")
          ) {
            wires[0].push(child);
          }
          if (
            meshName.includes("wire02") ||
            child.parent?.name.includes("Wire02")
          ) {
            wires[1].push(child);
          }

          // Combs
          if (
            meshName.includes("clockwerk") ||
            meshName.includes("stealth") ||
            meshName.startsWith("comb")
          ) {
            combs.push(child);
          }

          // Connectors
          if (child.name.startsWith("SmartCombine")) {
            connectors.push(child);
          }

          // Interaction handlers
          child.userData = {
            ...child.userData,
            onPointerOver: (event: any) => {
              event.stopPropagation();
              if (child.material instanceof THREE.MeshPhysicalMaterial) {
                child.material.emissive?.setHex?.(0x444444);
              }
            },
            onPointerOut: () => {
              if (child.material instanceof THREE.MeshPhysicalMaterial) {
                child.material.emissive?.setHex?.(0x000000);
              }
            },
            onClick: (event: any) => {
              event.stopPropagation();
              if (wires[0].includes(child)) {
                onPartSelect?.("wire-0");
              } else if (wires[1].includes(child)) {
                onPartSelect?.("wire-1");
              } else if (combs.includes(child)) {
                onPartSelect?.("comb");
              } else if (connectors.includes(child)) {
                onPartSelect?.("connector");
              }
            },
          };
        }
      });

      setWireMeshes(wires);
      setCombMeshes(combs);
      setCombGroups(combRoots);
      setConnectorMeshes(connectors);
      setConnectorGroups(connectorRoots);
    }

    onLoad?.();
  }, [scene]);

  // --- Dynamic updates ---

  // Wire colors + patterns
  useEffect(() => {
    wireMeshes.forEach((group, i) => {
      group.forEach((mesh) => {
        const colorConfig = config.cableColors[i];
        if (!colorConfig) return;

        if (colorConfig.pattern === "striped") {
          // dynamically generate material with 2 colors
          const mat = createBraidedMaterial([colorConfig.hex, "#000000"]);
          mesh.material = mat;
        } else {
          mesh.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(colorConfig.hex),
            roughness: 0.5,
            metalness: 0.8,
            clearcoat: 0.8,
            clearcoatRoughness: 0.7,
          });
        }
      });
    });
  }, [config.cableColors, wireMeshes]);

  // Comb visibility + colors
  useEffect(() => {
    const activeName = getCombGroupName(config.combType);

    combGroups.forEach((group) => {
      group.visible = group.name === activeName;
      if (group.visible) {
        group.traverse((combChild) => {
          const name = combChild.name;
          if (name.includes("One"))
            combChild.visible = config.combQuantity >= 1;
          else if (name.includes("Two"))
            combChild.visible = config.combQuantity >= 2;
          else if (
            name.includes("Three") ||
            name.includes("Four") ||
            name.includes("Five") ||
            name.includes("Six") ||
            name.includes("Seven") ||
            name.includes("Eight")
          ) {
            combChild.visible = false;
          }
        });
      }
    });

    combMeshes.forEach((mesh) => {
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: config.combColor || "#666666",
        roughness: 0.2,
        metalness: 0.1,
      });
    });
  }, [
    config.combType,
    config.combQuantity,
    config.combColor,
    combGroups,
    combMeshes,
  ]);

  // Connector visibility + colors
  useEffect(() => {
    connectorGroups.forEach((group) => {
      group.visible =
        (config.connectorOrientation === "inside" &&
          group.name === "Opt_Inside_e") ||
        (config.connectorOrientation === "outside" &&
          group.name === "Opt_Outside_e");
    });

    connectorMeshes.forEach((mesh) => {
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: config.connectorColor || "#333333",
        roughness: 0.3,
        metalness: 0.9,
      });
    });
  }, [
    config.connectorOrientation,
    config.connectorColor,
    connectorGroups,
    connectorMeshes,
  ]);

  // Small idle animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return <group ref={groupRef} scale={2} />;
};

export default Opt_4pinEx;

// Drei needs GLTF preloading
useGLTF.preload("/models/extension-glb/Opt_4pinEx_e.glb");
