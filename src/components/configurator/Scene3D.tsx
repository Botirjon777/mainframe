"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef, useEffect, useState } from "react";
import {
  OrbitControls,
  Environment,
  PerspectiveCamera,
} from "@react-three/drei";
import { LoaderOverlay } from "./LoaderOverlay";
import { OptimizedCableModel } from "../models/OptimizedCableModel";
import type {
  ConfiguratorState,
  Cable,
  Comb,
  Connector,
} from "../../types/configurator";
import * as THREE from "three";

function CameraController({ controlsRef }: { controlsRef: any }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0.5, 0.5, 0.5)); // default
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const [isAutoMoving, setIsAutoMoving] = useState(false);
  const lerpSpeed = 0.08;

  useEffect(() => {
    const handleCameraPositionChange = (
      event: CustomEvent<{
        pos: [number, number, number];
        lookAt?: [number, number, number];
      }>
    ) => {
      const { pos, lookAt } = event.detail;
      targetPos.current.set(...pos);
      if (lookAt) targetLookAt.current.set(...lookAt);
      setIsAutoMoving(true); // start auto movement
    };

    window.addEventListener(
      "changeCameraPosition",
      handleCameraPositionChange as EventListener
    );
    return () =>
      window.removeEventListener(
        "changeCameraPosition",
        handleCameraPositionChange as EventListener
      );
  }, []);

  useFrame(() => {
    if (isAutoMoving) {
      // Lerp towards target
      camera.position.lerp(targetPos.current, lerpSpeed);

      if (controlsRef.current) {
        controlsRef.current.target.lerp(targetLookAt.current, lerpSpeed);
        controlsRef.current.update();
      }

      // Stop auto movement once we're "close enough"
      if (camera.position.distanceTo(targetPos.current) < 0.01) {
        setIsAutoMoving(false);
      }
    }
  });

  return null;
}

interface Scene3DProps {
  config: ConfiguratorState;
  onPartSelect?: (partId: string) => void;
  onWireCountUpdate?: (count: number) => void;
  cables?: Cable[];
  combs?: Comb[];
  connectors?: Connector[];
  onSceneLoaded?: () => void;
}

export const Scene3D = ({
  config,
  onPartSelect,
  onWireCountUpdate,
  cables = [],
  combs = [],
  connectors = [],
  onSceneLoaded,
}: Scene3DProps) => {
  const cameraRef = useRef<any>();
  const controlsRef = useRef<any>();
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [loadStartTime, setLoadStartTime] = useState<number>(0);

  useEffect(() => {
    if (isModelLoaded && onSceneLoaded) {
      onSceneLoaded();
    }
  }, [isModelLoaded, onSceneLoaded]);

  useEffect(() => {
    setLoadStartTime(performance.now());
    setIsModelLoaded(false);
  }, [config.selectedCableOption]);

  const handleModelLoad = () => {
    if (!isModelLoaded) {
      const loadTime = performance.now() - loadStartTime;
      console.log(`Model loaded in ${loadTime.toFixed(1)}ms`);
      setIsModelLoaded(true);
    }
  };

  // When comb changes, move very close to combs
  useEffect(() => {
    if (config.combType) {
      window.dispatchEvent(
        new CustomEvent("changeCameraPosition", {
          detail: {
            pos: [0.175, 0.1, 0.125], // closer zoom
            lookAt: [0, 0, 0], // orbit around center
          },
        })
      );
    }
  }, [config.combType]);

  // When connector changes, move closer to connectors
  useEffect(() => {
    if (config.connectorOrientation) {
      window.dispatchEvent(
        new CustomEvent("changeCameraPosition", {
          detail: {
            pos: [0.25, -0.1, 0.3], // closer but from side
            lookAt: [0, 0, 0], // orbit around connector area
          },
        })
      );
    }
  }, [config.connectorOrientation]);

  return (
    <div className="w-full h-full bg-neutral-700 rounded-lg overflow-hidden shadow-configurator">
      <Canvas
        gl={{
          antialias: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
      >
        <Suspense
          fallback={<LoaderOverlay onLoad={() => setIsModelLoaded(true)} />}
        >
          <PerspectiveCamera
            ref={cameraRef}
            makeDefault
            position={[0.5, 0.5, 0.5]}
            fov={50}
          />

          {/* Simple optimized lighting */}
          <ambientLight intensity={0.35} />
          <directionalLight position={[5, 5, 5]} intensity={0.6} />

          {/* Local HDRI background */}
          <Environment
            files="/textures/env/qwantani_dusk_2_puresky_1k.hdr"
            background
          />

          {/* Optimized model loader */}
          <OptimizedCableModel
            config={config}
            onPartSelect={onPartSelect}
            onWireCountUpdate={onWireCountUpdate}
            onLoad={handleModelLoad}
          />

          <OrbitControls
            ref={controlsRef}
            enablePan
            enableZoom
            enableRotate
            minDistance={0.2}
            maxDistance={2}
            autoRotate={false}
          />

          {/* Camera animation */}
          <CameraController controlsRef={controlsRef} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Scene3D;
