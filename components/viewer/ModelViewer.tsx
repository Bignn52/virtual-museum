"use client";

import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  ContactShadows,
  Center,
  useProgress,
} from "@react-three/drei";
import * as THREE from "three";
import { useLanguage } from "@/components/providers/LanguageProvider";


function LoadedModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);

  useEffect(() => {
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

function LoadingOverlay() {
  const { active, progress } = useProgress();
  const { lang } = useLanguage();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!active && progress === 100) {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsVisible(true);
    }
  }, [active, progress]);

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        zIndex: 5,
        background: "linear-gradient(145deg, #f8f4ee 0%, #f0ebe3 100%)",
        transition: "opacity 0.3s",
        opacity: active || progress < 100 ? 1 : 0,
      }}
    >
      <div style={{
        width: "50px", height: "50px",
        border: "3px solid rgba(30,92,69,.15)",
        borderTopColor: "var(--primary)",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
      }} />
      <span style={{ fontSize: "1.1rem", color: "var(--primary)", fontWeight: "bold" }}>
        {progress.toFixed(0)}%
      </span>
      <div style={{ width: "140px", height: "6px", background: "rgba(30,92,69,.15)", borderRadius: "3px", overflow: "hidden" }}>
        <div style={{ width: `${progress}%`, height: "100%", background: "var(--primary)", transition: "width 0.2s ease-out" }} />
      </div>
      <span style={{ fontSize: ".85rem", color: "var(--primary)", fontWeight: 500, marginTop: "4px" }}>
        {lang === "th" ? "กำลังโหลด 3D โมเดล…" : "Loading 3D Model…"}
      </span>
    </div>
  );
}

/* ─── Main Viewer ────────────────────────────────── */
interface ModelViewerProps {
  modelUrl: string;
}

export default function ModelViewer({ modelUrl }: ModelViewerProps) {
  // Force remount when modelUrl changes so useGLTF fetches fresh
  const [key, setKey] = useState(0);
  
  useEffect(() => {
    // Preload the model
    try {
      useGLTF.preload(modelUrl);
    } catch {
      // ignore preload errors
    }
    // Bump key to force Canvas remount on URL change
    setTimeout(() => setKey((k) => k + 1), 0);
  }, [modelUrl]);

  const { lang } = useLanguage();

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        borderRadius: "inherit",
        overflow: "hidden",
      }}
    >
      <LoadingOverlay />

      <Canvas
        key={`canvas-${key}`}
        camera={{ position: [0, 0.5, 3.5], fov: 45, near: 0.01, far: 100 }}
        shadows
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.4}
          castShadow
          shadow-mapSize={[512, 512]}
        />
        <directionalLight position={[-4, 2, -4]} intensity={0.4} />
        <Environment preset="city" />

        {/* Model content */}
        <Suspense fallback={null}>
          <LoadedModel url={modelUrl} />
          <ContactShadows
            position={[0, -1, 0]}
            opacity={0.35}
            scale={5}
            blur={2}
            far={3}
          />
        </Suspense>

        {/* Controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={0.5}
          maxDistance={8}
          autoRotate
          autoRotateSpeed={0.8}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 1.8}
          target={[0, 0, 0]}
        />
      </Canvas>

      {/* Hint overlay */}
      <div style={{
        position: "absolute",
        bottom: "14px",
        left: "50%",
        transform: "translateX(-50%)",
        background: "rgba(0,0,0,.45)",
        backdropFilter: "blur(6px)",
        color: "rgba(255,255,255,.85)",
        fontSize: ".72rem",
        padding: "5px 14px",
        borderRadius: "999px",
        whiteSpace: "nowrap",
        pointerEvents: "none",
        letterSpacing: ".04em",
      }}>
        {lang === "th" ? "👆 1 นิ้วเพื่อหมุน · 2 นิ้วเพื่อซูม" : "👆 1 finger to rotate · 2 fingers to zoom"}
      </div>
    </div>
  );
}
