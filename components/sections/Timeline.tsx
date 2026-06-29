"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import Link from "next/link";
import { useState } from "react";
import dynamic from "next/dynamic";

const MiniModelViewer = dynamic(() => import("@/components/viewer/MiniModelViewer"), { ssr: false });

const eras = [
  { 
    year: "2,300–1,800 ปีก่อน", yearEn: "2,300-1,800 Years Ago", 
    label: "ก่อนประวัติศาสตร์", labelEn: "Prehistoric", 
    color: "#6D4C41", dot: "#A1887F", value: "ก่อนประวัติศาสตร์",
    modelUrl: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/1.glb",
    artifactName: "ภาชนะดินเผา", artifactNameEn: "Earthenware Vessel"
  },
  { 
    year: "พ.ศ. 1100–1600", yearEn: "1100-1600 BE", 
    label: "ยุควัฒนธรรมทวารวดี", labelEn: "Dvaravati Culture", 
    color: "#2E7D5A", dot: "#66BB6A", value: "ทวารวดี",
    modelUrl: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/27.glb",
    artifactName: "กุณฑี", artifactNameEn: "Kundi (Water Pourer)"
  },
  { 
    year: "พ.ศ. 1600–1800", yearEn: "1600-1800 BE", 
    label: "ยุควัฒนธรรมล้านช้าง", labelEn: "Lan Xang Culture", 
    color: "#1565C0", dot: "#42A5F5", value: "ล้านช้าง",
    modelUrl: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/29.glb",
    artifactName: "พระพุทธรูปปางมารวิชัย", artifactNameEn: "Buddha Subduing Mara"
  },
  { 
    year: "พ.ศ. 2300–ปัจจุบัน", yearEn: "2300 BE - Present", 
    label: "ยุครัตนโกสินทร์", labelEn: "Rattanakosin Period", 
    color: "#7B1FA2", dot: "#CE93D8", value: "รัตนโกสินทร์",
    modelUrl: "https://media.githubusercontent.com/media/Bignn52/virtual-museum/main/public/models/30.glb",
    artifactName: "พระพุทธรูปสำริด", artifactNameEn: "Bronze Buddha Statue"
  },
];

export default function Timeline() {
  const { lang } = useLanguage();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  
  const activeEra = activeIdx !== null ? eras[activeIdx] : null;

  return (
    <section id="timeline" style={{ background: "var(--bg-alt)", padding: "96px 0" }}>
      <div className="container">

        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <span className="section-label">{lang === "th" ? "History" : "History"}</span>
          <h2 className="section-title" style={{ textAlign: "center" }}>{lang === "th" ? "ลำดับพัฒนาการทางประวัติศาสตร์" : "Historical Development Timeline"}</h2>
          <div className="divider" style={{ margin: "16px auto 0" }} />
          <p className="section-sub" style={{ margin: "16px auto 0" }}>
            {lang === "th" ? "คลิกที่ยุคสมัยเพื่อดูตัวอย่างโบราณวัตถุ 3 มิติในยุคนั้น" : "Click on an era to view its representative 3D artifact"}
          </p>
        </div>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
          gap: "48px",
          alignItems: "center"
        }}>
          {/* Timeline */}
          <div style={{ position: "relative", maxWidth: "480px", margin: "0 auto", width: "100%" }}>
            {/* Vertical line */}
            <div style={{
              position: "absolute",
              left: "22px",
              top: "12px",
              bottom: "12px",
              width: "2px",
              background: "var(--border)",
            }} />

            {eras.map((era, i) => {
              const isActive = activeIdx === i;
              return (
                <button
                  key={era.label}
                  onClick={() => setActiveIdx(i)}
                  style={{
                    display: "flex",
                    gap: "24px",
                    alignItems: "flex-start",
                    marginBottom: i < eras.length - 1 ? "32px" : 0,
                    position: "relative",
                    textDecoration: "none",
                    width: "100%",
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                  }}
                  className="group"
                >
                  {/* Dot */}
                  <div style={{
                    flexShrink: 0,
                    width: "46px", height: "46px",
                    borderRadius: "50%",
                    background: isActive ? era.color : era.dot + "22",
                    border: `2px solid ${isActive ? era.color : era.dot}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    zIndex: 1,
                    transition: "all 0.3s",
                    boxShadow: isActive ? `0 0 15px ${era.color}66` : "none"
                  }} className={isActive ? "" : "group-hover:scale-110 group-hover:bg-white"}>
                    <div style={{ 
                      width: "10px", height: "10px", borderRadius: "50%", 
                      background: isActive ? "#fff" : era.dot 
                    }} />
                  </div>

                  {/* Content */}
                  <div style={{
                    flex: 1,
                    background: isActive ? "var(--bg)" : "var(--bg-card)",
                    border: `1px solid ${isActive ? era.color : "var(--border)"}`,
                    borderRadius: "var(--radius-sm)",
                    padding: "18px 22px",
                    boxShadow: isActive ? `0 4px 20px ${era.color}15` : "var(--shadow-sm)",
                    transition: "all 0.3s",
                    transform: isActive ? "translateX(8px)" : "none",
                  }} className={isActive ? "" : "group-hover:-translate-y-1 group-hover:shadow-md group-hover:border-gray-300"}>
                    <div style={{ fontSize: ".75rem", color: isActive ? era.color : "var(--fg-muted)", marginBottom: "4px", fontWeight: 700 }}>
                      {lang === "th" ? era.year : era.yearEn}
                    </div>
                    <div style={{ fontSize: "1rem", fontWeight: 700, color: isActive ? "var(--fg)" : era.color }}>
                      {lang === "th" ? era.label : era.labelEn}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Model Viewer Display */}
          {activeEra && (
            <div style={{
              background: "linear-gradient(145deg, #f0ebe3 0%, #e5ddd0 100%)",
              borderRadius: "24px",
              padding: "24px",
              border: "1px solid rgba(255,255,255,0.5)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
              display: "flex",
              flexDirection: "column",
              height: "500px",
              position: "relative",
              overflow: "hidden"
            }}>
              {/* Header info */}
              <div style={{ position: "relative", zIndex: 10, textAlign: "center", marginBottom: "16px" }}>
                <span style={{ 
                  display: "inline-block",
                  padding: "6px 16px",
                  borderRadius: "20px",
                  background: `${activeEra.color}15`,
                  color: activeEra.color,
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  marginBottom: "8px"
                }}>
                  {lang === "th" ? activeEra.label : activeEra.labelEn}
                </span>
                <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--fg)", margin: 0 }}>
                  {lang === "th" ? activeEra.artifactName : activeEra.artifactNameEn}
                </h3>
              </div>

              {/* Viewer */}
              <div style={{ flex: 1, position: "relative", width: "100%", minHeight: 0 }}>
                <MiniModelViewer key={activeEra.modelUrl} modelUrl={activeEra.modelUrl} />
              </div>

              {/* Link to gallery */}
              <div style={{ position: "relative", zIndex: 10, textAlign: "center", marginTop: "16px" }}>
                <Link 
                  href={`/?period=${encodeURIComponent(activeEra.value)}#gallery`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "12px 24px",
                    background: activeEra.color,
                    color: "#fff",
                    borderRadius: "12px",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    textDecoration: "none",
                    boxShadow: `0 8px 16px ${activeEra.color}40`,
                    transition: "all 0.3s"
                  }}
                  className="hover:scale-105 hover:shadow-lg"
                >
                  {lang === "th" ? `ดูโบราณวัตถุยุค${activeEra.value}ทั้งหมด` : `View all ${activeEra.labelEn} artifacts`}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}