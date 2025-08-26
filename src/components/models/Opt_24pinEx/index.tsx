"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { ConfiguratorState } from "@/types/configurator";

interface Opt24PinExProps {
  config: ConfiguratorState;
  onPartSelect?: (partId: string) => void;
  onLoad?: () => void;
}

export const Opt_24pinEx = ({
  config,
  onPartSelect,
  onLoad,
}: Opt24PinExProps) => {
  const groupRef = useRef<THREE.Group>(null);

  // Store refs
  const [wireMeshes, setWireMeshes] = useState<THREE.Mesh[][]>([]);
  const [combMeshes, setCombMeshes] = useState<THREE.Mesh[]>([]);
  const [combGroups, setCombGroups] = useState<THREE.Object3D[]>([]);
  const [connectorMeshes, setConnectorMeshes] = useState<THREE.Mesh[]>([]);
  const [connectorGroups, setConnectorGroups] = useState<THREE.Object3D[]>([]);

  // Load GLB model
  const { scene } = useGLTF("/models/extension-glb/Opt_24pinEx_e.glb");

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

  // Process scene
  useEffect(() => {
    if (!scene) return;

    if (groupRef.current) {
      groupRef.current.clear();
      const clonedScene = scene.clone(true);
      groupRef.current.add(clonedScene);

      const wires: THREE.Mesh[][] = Array.from({ length: 24 }, () => []);
      const combs: THREE.Mesh[] = [];
      const combRoots: THREE.Object3D[] = [];
      const connectors: THREE.Mesh[] = [];
      const connectorRoots: THREE.Object3D[] = [];

      clonedScene.traverse((child) => {
        if (!(child instanceof THREE.Object3D)) return;
        const name = child.name;

        // Cable root
        if (name === "Opt_24pinEx_e") {
          child.visible = true;
        } else if (name.includes("pinEx_e") && name !== "Opt_24pinEx_e") {
          child.visible = false;
        }

        // Comb groups
        if (
          name === "Opt_Stealth_e" ||
          name === "Opt_Overkill_e" ||
          name === "Opt_Clickwerk_e"
        ) {
          combRoots.push(child);
        }

        // Connector groups (custom mapping!)
        if (name === "ConnectorInside" || name === "Connectors") {
          connectorRoots.push(child);
        }

        if (child instanceof THREE.Mesh) {
          const meshName = child.name.toLowerCase();

          // Collect wires dynamically
          for (let i = 1; i <= 24; i++) {
            const wireId = i.toString().padStart(2, "0"); // Wire01..Wire24
            if (
              meshName.includes(`wire${wireId.toLowerCase()}`) ||
              child.parent?.name.includes(`Wire${wireId}`)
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

          // Connectors (children of ConnectorInside / Connectors)
          if (
            child.parent?.name === "ConnectorInside" ||
            child.parent?.name === "Connectors"
          ) {
            if (child instanceof THREE.Mesh) {
              // Clone material ONCE so each mesh can have unique color
              child.material = (child.material as THREE.Material).clone();
              connectors.push(child);
            }
          }

          // Interaction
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
              for (let i = 0; i < 24; i++) {
                if (wires[i].includes(child)) {
                  onPartSelect?.(`wire-${i}`);
                  return;
                }
              }
              if (combs.includes(child)) onPartSelect?.("comb");
              else if (connectors.includes(child)) onPartSelect?.("connector");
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

  // --- Dynamic Updates ---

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

  // Comb visibility + color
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
          else combChild.visible = false;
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
          group.name === "ConnectorInside") ||
        (config.connectorOrientation === "outside" &&
          group.name === "Connectors");
    });

    connectorMeshes.forEach((mesh) => {
      if (
        mesh.material instanceof THREE.MeshStandardMaterial ||
        mesh.material instanceof THREE.MeshPhysicalMaterial
      ) {
        mesh.material.color.set(config.connectorColor || "#333333");
        mesh.material.needsUpdate = true;
      }
    });
  }, [
    config.connectorOrientation,
    config.connectorColor,
    connectorGroups,
    connectorMeshes,
  ]);

  // Idle animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return <group ref={groupRef} scale={2} />;
};

export default Opt_24pinEx;

useGLTF.preload("/models/extension-glb/Opt_24pinEx_e.glb");
