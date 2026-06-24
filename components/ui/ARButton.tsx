"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";


export default function ARButton({ modelUrl }: { modelUrl: string }) {
  const modelViewerRef = useRef<HTMLElement & { activateAR?: () => void }>(null);
  const [isReady, setIsReady] = useState(false);
  const { lang } = useLanguage();

  useEffect(() => {
    // Load model-viewer script dynamically
    if (!document.querySelector('script[src*="model-viewer"]')) {
      const script = document.createElement("script");
      script.type = "module";
      script.src = "https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js";
      script.onload = () => setIsReady(true);
      document.head.appendChild(script);
    } else {
      setTimeout(() => setIsReady(true), 0);
    }
  }, []);

  const handleARClick = () => {
    if (modelViewerRef.current && modelViewerRef.current.activateAR) {
      try {
        modelViewerRef.current.activateAR();
      } catch (err) {
        console.error("AR Activation Error:", err);
        alert(lang === "th" ? "เกิดข้อผิดพลาดในการเปิดระบบ AR กรุณาลองใหม่อีกครั้ง" : "Error activating AR. Please try again.");
      }
    } else {
      alert(lang === "th" ? "อุปกรณ์ของคุณอาจยังไม่รองรับระบบ AR ผ่านเบราว์เซอร์ หรือระบบกำลังโหลด กรุณารอสักครู่" : "Your device might not support AR in the browser, or the system is still loading. Please wait.");
    }
  };

  return (
    <>
      {/* Hidden model-viewer element used solely to trigger native AR */}
      {isReady && (
        <div style={{ display: "none" }}>
          {React.createElement("model-viewer", {
            ref: modelViewerRef,
            src: modelUrl,
            ar: true,
            "ar-modes": "webxr scene-viewer quick-look",
            "camera-controls": true
          })}
        </div>
      )}

      <button
        onClick={handleARClick}
        style={{ touchAction: "manipulation" }}
        className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-white shadow-lg shadow-amber-500/30 transition-all hover:scale-105 active:scale-95 font-bold"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
        {lang === "th" ? "ดูในสถานที่จริง (AR)" : "View in AR"}
      </button>
    </>
  );
}
