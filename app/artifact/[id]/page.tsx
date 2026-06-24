"use client";

import { notFound, useParams } from "next/navigation";
import { artifacts } from "@/data/artifacts";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState } from "react";
import ARButton from "@/components/ui/ARButton";
import { useLanguage } from "@/components/providers/LanguageProvider";
import ShareModal from "@/components/ui/ShareModal";

/* ─── 3D Viewer — dynamic (no SSR) ──────────────── */
const ModelViewer = dynamic(
  () => import("@/components/viewer/ModelViewer"),
  {
    ssr: false,
    loading: () => (
      <div style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        color: "var(--fg-muted)",
      }}>
        <div style={{
          width: "44px", height: "44px",
          border: "3px solid rgba(30,92,69,.15)",
          borderTopColor: "var(--primary)",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }} />
        <span style={{ fontSize: ".85rem", color: "var(--primary)" }}>กำลังโหลด 3D โมเดล…</span>
      </div>
    ),
  }
);

/* ─── Info Row ───────────────────────────────────── */
function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  if (!value || value === "-") return null;
  return (
    <div className="info-row">
      <span className="info-icon">{icon}</span>
      <div className="info-content">
        <span className="info-label">{label}</span>
        <span className="info-value">{value}</span>
      </div>
    </div>
  );
}

export default function ArtifactPageClient() {
  const params = useParams();
  const id = Number(params?.id);
  const artifact = artifacts.find((item) => item.id === id);

  const [activeModelIdx, setActiveModelIdx] = useState(0);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const { lang } = useLanguage();

  if (!artifact) notFound();

  // Use models array if available, otherwise fallback to single model
  const modelList = artifact.models && artifact.models.length > 0
    ? artifact.models
    : [artifact.model];

  const currentModel = modelList[activeModelIdx];

  return (
    <>
      <style>{`
        @keyframes spin{to{transform:rotate(360deg)}}
        body { margin: 0; padding: 0; background-color: var(--bg); }
        
        .artifact-layout { 
          display: flex; 
          flex-direction: column; 
          height: 100vh; 
          height: 100dvh;
          overflow: hidden; 
          background: var(--bg); 
        }
        
        .artifact-header { 
          height: 60px;
          min-height: 60px;
          background: var(--bg-card); 
          display: flex; 
          align-items: center; 
          justify-content: space-between; 
          padding: 0 20px; 
          border-bottom: 1px solid var(--border);
          z-index: 100;
          flex-shrink: 0;
        }
        
        .header-left { display: flex; align-items: center; gap: 12px; }
        .back-btn { 
          width: 36px; height: 36px; 
          border-radius: 50%; 
          background: var(--bg-alt); 
          display: flex; align-items: center; justify-content: center; 
          color: var(--primary); 
          text-decoration: none;
          transition: all 0.2s;
          flex-shrink: 0;
        }
        .back-btn:hover { background: var(--border); }
        .header-title-container { display: flex; flex-direction: column; min-width: 0; }
        .header-title { 
          font-size: 1rem; 
          font-weight: 800; 
          color: var(--fg); 
          line-height: 1.2;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .header-subtitle { font-size: 0.72rem; color: var(--fg-muted); font-weight: 600; }
        
        .header-right .view-3d-btn {
          width: 36px; height: 36px;
          border-radius: 8px;
          background: var(--bg-alt);
          display: flex; align-items: center; justify-content: center;
          color: var(--primary);
          flex-shrink: 0;
        }

        .artifact-content { 
          display: flex; 
          flex: 1; 
          overflow: hidden;
          min-height: 0;
        }
        
        .viewer-container { 
          flex: 1; 
          position: relative; 
          background: linear-gradient(145deg, #f8f4ee 0%, #f0ebe3 100%);
          display: flex; 
          flex-direction: column;
          min-height: 0;
        }
        
        .details-sidebar { 
          width: 400px; 
          background: var(--bg-card); 
          padding: 32px; 
          display: flex; flex-direction: column; 
          border-left: 1px solid var(--border);
          overflow-y: auto;
          box-sizing: border-box;
        }
        
        .details-header { display: flex; align-items: center; gap: 8px; color: var(--primary); font-size: 0.85rem; font-weight: 700; margin-bottom: 16px; }
        .details-divider { width: 40px; height: 3px; background: var(--accent); border-radius: 2px; margin-bottom: 24px; }
        
        .details-category { font-size: 0.8rem; color: var(--primary-lt); font-weight: 600; margin-bottom: 4px; }
        .details-title { font-size: 1.8rem; font-weight: 800; color: var(--fg); margin-bottom: 8px; line-height: 1.2; }
        .details-code { font-size: 0.8rem; color: var(--fg-muted); margin-bottom: 24px; font-family: monospace; }
        
        .info-grid {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 32px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--border);
        }
        
        .info-row { display: flex; gap: 14px; align-items: flex-start; }
        .info-icon { font-size: 1.1rem; margin-top: 2px; }
        .info-content { display: flex; flex-direction: column; }
        .info-label { font-size: 0.72rem; font-weight: 700; color: var(--fg-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 2px; }
        .info-value { font-size: 0.92rem; color: var(--fg); line-height: 1.5; font-weight: 500; }
        
        .details-description-title { font-size: 0.72rem; font-weight: 700; color: var(--fg-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px; display: flex; align-items: center; gap: 6px; }
        .details-description { font-size: 0.95rem; color: var(--fg); line-height: 1.7; margin-bottom: 40px; background: var(--bg-alt); padding: 16px; border-radius: 12px; }
        
        .primary-button {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          width: 100%;
          padding: 14px 0;
          background: var(--primary);
          color: #fff;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.95rem;
          text-decoration: none;
          transition: background 0.2s;
          margin-top: auto;
        }
        .primary-button:hover { background: var(--primary-lt); }
        
        /* ─── Mobile ─── */
        @media (max-width: 768px) {
          .artifact-layout { 
            height: auto; 
            min-height: 100vh;
            min-height: 100dvh;
            overflow-y: auto; 
            overflow-x: hidden;
          }
          .artifact-header { 
            padding: 0 12px; 
            height: 56px; 
            min-height: 56px;
            position: sticky;
            top: 0;
            z-index: 100;
          }
          .artifact-content { 
            flex-direction: column; 
            overflow: visible;
            flex: none;
          }
          .viewer-container { 
            height: 44vh;
            min-height: 260px;
            max-height: 380px;
            flex: none;
          }
          .details-sidebar { 
            width: 100%; 
            padding: 20px 16px 40px; 
            border-left: none; 
            border-top: 1px solid var(--border);
            overflow: visible;
          }
          .details-title { font-size: 1.3rem; }
          .details-description { padding: 12px; font-size: .9rem; }
          .info-grid { gap: 12px; margin-bottom: 24px; padding-bottom: 16px; }
        }
      `}</style>

      <div className="artifact-layout">
        <header className="artifact-header">
          <div className="header-left">
            <Link href="/#gallery" className="back-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </Link>
            <div className="header-title-container">
              <span className="header-title">{lang === "th" ? (artifact.name !== "-" ? artifact.name : "ไม่ระบุชื่อ") : (artifact.nameEn !== "-" ? (artifact.nameEn || artifact.name) : "Unnamed")}</span>
              <span className="header-subtitle">{lang === "th" ? artifact.category : (artifact.categoryEn || artifact.category)}</span>
            </div>
          </div>
          <div className="header-right">
            <div className="view-3d-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                <line x1="12" y1="22.08" x2="12" y2="12"></line>
              </svg>
            </div>
          </div>
        </header>

        <div className="artifact-content">
          <div className="viewer-container relative">
            
            {/* Logos Overlay (Top Left) */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 pointer-events-none">
              {["/logos/logo1.png", "/logos/logo2.png", "/logos/logo3.png"].map((src, i) => (
                <div
                  key={i}
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.8)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    padding: "3px",
                    pointerEvents: "auto",
                  }}
                >
                  <img
                    src={src}
                    alt="ตราสัญลักษณ์"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                  />
                </div>
              ))}
            </div>

            {/* AR Button Overlay (Top Right) */}
            <div className="absolute top-4 right-4 z-20 flex flex-col gap-3 items-end pointer-events-none">
              <div className="pointer-events-auto">
                <ARButton modelUrl={currentModel} />
              </div>
            </div>

            <ModelViewer modelUrl={currentModel} />
          </div>

          <aside className="details-sidebar">
            <div className="details-header">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
              {lang === "th" ? "รายละเอียดวัตถุ" : "Artifact Details"}
            </div>
            <div className="details-divider"></div>
            
            <div className="flex justify-between items-start">
              <div>
                <div className="details-category">{lang === "th" ? artifact.category : (artifact.categoryEn || artifact.category)}</div>
                <h1 className="details-title">{lang === "th" ? (artifact.name !== "-" ? artifact.name : "ไม่ระบุชื่อ") : (artifact.nameEn !== "-" ? (artifact.nameEn || artifact.name) : "Unnamed")}</h1>
              </div>
              <button 
                onClick={() => setIsShareModalOpen(true)}
                className="w-10 h-10 flex-shrink-0 bg-amber-50 hover:bg-amber-100 text-amber-700 rounded-full flex items-center justify-center transition-colors"
                title={lang === "th" ? "แชร์ / QR Code" : "Share / QR Code"}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
              </button>
            </div>
            
            {/* Variant Selector (Beautiful Design) */}
            {modelList.length > 1 && (
              <div className="flex flex-col gap-3 my-5 bg-amber-50/60 p-4 rounded-2xl border border-amber-100/60 shadow-inner">
                <span className="text-sm font-bold text-amber-900 flex items-center gap-2">
                  <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                  {lang === "th" ? "มีหลายชิ้นส่วน เลือกดูโมเดล:" : "Multiple parts, select model:"}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {modelList.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveModelIdx(idx)}
                      style={{ touchAction: "manipulation" }}
                      className={`relative flex items-center justify-center gap-2 px-3 py-3 text-sm font-bold rounded-xl transition-all overflow-hidden ${
                        activeModelIdx === idx 
                          ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30 scale-[1.02] ring-2 ring-white/80" 
                          : "bg-white text-gray-600 shadow-sm border border-gray-200 hover:bg-gray-50 hover:border-amber-300 hover:text-amber-700 active:scale-95"
                      }`}
                    >
                      {activeModelIdx === idx && (
                        <div className="absolute inset-0 bg-white/20 blur-[2px] rounded-xl" />
                      )}
                      <span className="relative z-10 text-[0.85rem]">{lang === "th" ? `ส่วนที่ ${idx + 1}` : `Part ${idx + 1}`}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {artifact.code && (
              <div className="details-code" style={{ marginTop: modelList.length > 1 ? "0" : "4px" }}>
                {lang === "th" ? "รหัส:" : "Code:"} {artifact.code}
              </div>
            )}
            
            <div className="info-grid">
              <InfoRow 
                icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>} 
                label={lang === "th" ? "ยุคสมัย" : "Era"} 
                value={lang === "th" ? artifact.period : (artifact.periodEn || artifact.period)} 
              />
              <InfoRow 
                icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 0 0 9-9c0-3.5-3-9-9-9s-9 5.5-9 9a9 9 0 0 0 9 9z"/><path d="M8 7v4"/><path d="M16 7v4"/><path d="M12 7v4"/><path d="M8 15h8"/></svg>} 
                label={lang === "th" ? "วัสดุ" : "Material"} 
                value={lang === "th" ? artifact.material : (artifact.materialEn || artifact.material)} 
              />
              <InfoRow 
                icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.3 15.3l-3.6-3.6a2 2 0 0 0-2.8 0l-10.6 10.6a2 2 0 0 0 0 2.8l3.6 3.6a2 2 0 0 0 2.8 0l10.6-10.6a2 2 0 0 0 0-2.8z"/><path d="M2 2l4.3 4.3"/><path d="M8.2 4.1l2.7 2.7"/><path d="M11.8 7.7l2.7 2.7"/><path d="M15.4 11.3l2.7 2.7"/></svg>} 
                label={lang === "th" ? "ขนาด" : "Dimensions"} 
                value={artifact.size} 
              />
              <InfoRow 
                icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>} 
                label={lang === "th" ? "สถานที่" : "Location"} 
                value={lang === "th" ? artifact.location : (artifact.locationEn || artifact.location)} 
              />
            </div>
            
            {artifact.description && artifact.description !== "-" && (
              <>
                <div className="details-description-title">
                  <span style={{ display: "flex", color: "var(--primary)" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span> {lang === "th" ? "ลักษณะ" : "Description"}
                </div>
                <div className="details-description">
                  {lang === "th" ? artifact.description : (artifact.descriptionEn || artifact.description)}
                </div>
              </>
            )}

            {/* Related Models Section */}
            {(() => {
              const relatedModels = artifacts.filter(
                (a) => a.category === artifact.category && a.id !== artifact.id
              ).slice(0, 3); // show up to 3 related models

              if (relatedModels.length === 0) return null;

              return (
                <div style={{ marginTop: "16px", marginBottom: "40px" }}>
                  <div className="details-description-title" style={{ marginBottom: "16px" }}>
                    <span style={{ display: "flex", color: "var(--primary)" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 0 0 9-9c0-3.5-3-9-9-9s-9 5.5-9 9a9 9 0 0 0 9 9z"/><path d="M8 7v4"/><path d="M16 7v4"/><path d="M12 7v4"/><path d="M8 15h8"/></svg></span> {lang === "th" ? "น่าสนใจในหมวดหมู่นี้" : "Related in this category"}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))", gap: "12px" }}>
                    {relatedModels.map((item) => (
                      <Link 
                        key={item.id} 
                        href={`/artifact/${item.id}`}
                        style={{ textDecoration: "none" }}
                        className="group flex flex-col gap-2"
                      >
                        <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden border border-gray-200 group-hover:border-amber-400 transition-colors shadow-sm relative">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-gray-700 leading-tight group-hover:text-amber-600 transition-colors line-clamp-2">
                          {lang === "th" ? item.name : (item.nameEn || item.name)}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })()}

            <Link href="/#gallery" className="primary-button mt-auto">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              {lang === "th" ? "กลับหน้าโมเดลทั้งหมด" : "Back to Gallery"}
            </Link>
          </aside>
        </div>
      </div>
      
      <ShareModal 
        isOpen={isShareModalOpen} 
        onClose={() => setIsShareModalOpen(false)} 
        title={`${lang === "th" ? (artifact.name !== "-" ? artifact.name : "ไม่ระบุชื่อ") : (artifact.nameEn !== "-" ? (artifact.nameEn || artifact.name) : "Unnamed")} - Virtual Museum`}
        lang={lang}
      />
    </>
  );
}