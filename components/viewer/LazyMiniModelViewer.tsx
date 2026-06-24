"use client";

import { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";

const MiniModelViewer = dynamic(
  () => import("@/components/viewer/MiniModelViewer"),
  { ssr: false }
);

interface LazyMiniModelViewerProps {
  modelUrl: string;
}

/**
 * Lazy-loads the 3D viewer only when the container scrolls near the viewport.
 * Uses a generous rootMargin so the model starts loading slightly before
 * it becomes visible, giving the user a seamless experience.
 */
export default function LazyMiniModelViewer({ modelUrl }: LazyMiniModelViewerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ width: "100%", height: "100%" }}>
      {visible ? (
        <MiniModelViewer modelUrl={modelUrl} />
      ) : (
        <div style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <div style={{
            width: "28px",
            height: "28px",
            border: "2.5px solid rgba(30,92,69,.15)",
            borderTopColor: "#1E5C45",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }} />
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      )}
    </div>
  );
}
