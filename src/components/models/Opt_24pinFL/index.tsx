"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { ConfiguratorState } from "@/types/configurator";

interface Opt24PinFLProps {
  config: ConfiguratorState;
  onPartSelect?: (partId: string) => void;
  onLoad?: () => void;
}

export const Opt_24pinFL = ({
  config,
  onPartSelect,
  onLoad,
}: Opt24PinFLProps) => {
  const groupRef = useRef<THREE.Group>(null);

  // Store references for dynamic updates
  const [wireMeshes, setWireMeshes] = useState<THREE.Mesh[][]>([]);
  const [combMeshes, setCombMeshes] = useState<THREE.Mesh[]>([]);
  const [combGroups, setCombGroups] = useState<THREE.Object3D[]>([]);
  const [connectorMeshes, setConnectorMeshes] = useState<THREE.Mesh[]>([]);
  const [connectorGroups, setConnectorGroups] = useState<THREE.Object3D[]>([]);

  const { scene: gltf } = useGLTF("/models/full-glb/Opt_24pinFL_e.glb");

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
    if (!gltf) return;

    groupRef.current?.clear();
    const clonedGltf = gltf.clone(true);
    groupRef.current?.add(clonedGltf);

    const wires: THREE.Mesh[][] = Array.from({ length: 24 }, () => []);
    const combs: THREE.Mesh[] = [];
    const combRoots: THREE.Object3D[] = [];
    const connectors: THREE.Mesh[] = [];
    const connectorRoots: THREE.Object3D[] = [];

    clonedGltf.traverse((child) => {
      if (!(child instanceof THREE.Object3D)) return;
      const name = child.name;

      // Cable root
      if (name === "Opt_24pinFL_e") {
        child.visible = true;
      } else if (name.includes("pinFL_e") && name !== "Opt_24pinFL_e") {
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

        // Wires - 24 wires for 24 pin full length
        for (let i = 1; i <= 24; i++) {
          if (
            meshName.includes(`wire${i.toString().padStart(2, "0")}`) ||
            child.parent?.name.includes(`Wire${i.toString().padStart(2, "0")}`)
          ) {
            wires[i - 1].push(child);
          }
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
            const wireIndex = wires.findIndex((group) => group.includes(child));
            if (wireIndex !== -1) {
              onPartSelect?.(`wire-${wireIndex}`);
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

    onLoad?.();
  }, [gltf]);

  // Wire colors
  useEffect(() => {
    wireMeshes.forEach((group, i) => {
      group.forEach((mesh) => {
        const colorConfig = config.cableColors[i];

        // fallback if config.cableColors[i] is missing
        const hex = colorConfig?.hex ?? "#888888";

        mesh.material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(hex),
          roughness: 0.1,
          metalness: 0.8,
          clearcoat: 0.8,
          clearcoatRoughness: 0.2,
        });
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
          // For 24 pin: allow up to 8 combs (typical max for full length)
          for (let i = 1; i <= 8; i++) {
            const combName = [
              "One",
              "Two",
              "Three",
              "Four",
              "Five",
              "Six",
              "Seven",
              "Eight",
            ][i - 1];
            if (name.includes(combName)) {
              combChild.visible = config.combQuantity >= i;
            }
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

  return <group ref={groupRef} scale={0.4} />;
};

export default Opt_24pinFL;
