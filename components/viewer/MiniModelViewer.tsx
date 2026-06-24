"use client";

import React, { Suspense, useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  Center,
} from "@react-three/drei";
import * as THREE from "three";

/* ─── Mini Model ─────────────────────────────────── */
function MiniModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);

  // Only traverse once
  const initialized = useRef(false);
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => { m.side = THREE.DoubleSide; });
        } else if (mesh.material) {
          (mesh.material as THREE.Material).side = THREE.DoubleSide;
        }
      }
    });
  }, [scene]);

  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}


interface MiniModelViewerProps {
  modelUrl: string;
}

export default function MiniModelViewer({ modelUrl }: MiniModelViewerProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 3.5], fov: 50, near: 0.01, far: 50 }}
      gl={{
        antialias: false,       // Save GPU — small preview doesn't need AA
        alpha: true,
        powerPreference: "low-power",
      }}
      dpr={[1, 1.5]}           // Limit pixel ratio for performance
      frameloop="demand"        // Only re-render when controls change
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 3]} intensity={1.2} />
      <directionalLight position={[-3, 2, -3]} intensity={0.3} />
      <Environment preset="city" />

      <Suspense fallback={null}>
        <MiniModel url={modelUrl} />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={1.5}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2.2}
      />
    </Canvas>
  );
}
