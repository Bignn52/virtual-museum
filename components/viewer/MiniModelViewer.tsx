"use client";

import React, { Suspense, useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  Center,
  Html,
} from "@react-three/drei";
import * as THREE from "three";

function Loader() {
  return (
    <Html center>
      <div style={{
        background: "rgba(255,255,255,0.9)",
        backdropFilter: "blur(8px)",
        padding: "16px 24px",
        borderRadius: "16px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
        color: "var(--primary)",
        fontWeight: "700",
        fontSize: "1rem",
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "center",
        gap: "12px"
      }}>
        <svg className="animate-spin" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="2" x2="12" y2="6"></line>
          <line x1="12" y1="18" x2="12" y2="22"></line>
          <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
          <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
          <line x1="2" y1="12" x2="6" y2="12"></line>
          <line x1="18" y1="12" x2="22" y2="12"></line>
          <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
          <line x1="16.24" y1="4.93" x2="19.07" y2="7.76"></line>
        </svg>
        กำลังโหลดโมเดล...
      </div>
    </Html>
  );
}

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

      <Suspense fallback={<Loader />}>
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
