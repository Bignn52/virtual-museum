"use client";

import { artifacts } from "@/data/artifacts";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, Suspense } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useSearchParams } from "next/navigation";

/* Image with error fallback */
function ArtifactImage({ src, alt, lang }: { src: string; alt: string; lang: string }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src || src === "-") {
    return (
      <div style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--bg-alt)",
        color: "var(--fg-muted)",
        zIndex: 1,
      }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: "8px", opacity: 0.4 }}>
          <path d="M12 21a9 9 0 0 0 9-9c0-3.5-3-9-9-9s-9 5.5-9 9a9 9 0 0 0 9 9z"/>
          <path d="M8 7v4"/>
          <path d="M16 7v4"/>
          <path d="M12 7v4"/>
          <path d="M8 15h8"/>
        </svg>
        <span style={{ fontSize: ".8rem", fontWeight: 600, opacity: 0.6 }}>{lang === "th" ? "รอเพิ่มรูปภาพ" : "Image pending"}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover"
      style={{ transition: "transform .5s ease", zIndex: 1 }}
      onError={() => setFailed(true)}
      unoptimized
    />
  );
}

const ALL = "ทั้งหมด";
const ALL_EN = "All";

const categoryColors: Record<string, string> = {
  "เครื่องปั้นดินเผา": "#2E7D5A",
  "พระพุทธรูป": "#7B4F1E",
  "ภาชนะ": "#1A5276",
  "ศิลาจารึก": "#6D4C41",
  "เครื่องใช้": "#5D4037",
  "เครื่องประดับ": "#6A1B9A",
  "โบราณวัตถุ": "#2E4057",
  "Pottery": "#2E7D5A",
  "Buddha Statue": "#7B4F1E",
  "Container": "#1A5276",
  "Inscription": "#6D4C41",
  "Utensil": "#5D4037",
  "Accessory": "#6A1B9A",
  "Artifact": "#2E4057",
};

function GalleryContent() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const periodParam = searchParams.get("period");

  const categoriesTh = [ALL, ...Array.from(new Set(artifacts.map((a) => a.category)))];
  const categoriesEn = [ALL_EN, ...Array.from(new Set(artifacts.map((a) => a.categoryEn || a.category)))];
  
  const categories = lang === "th" ? categoriesTh : categoriesEn;
  const activeAll = lang === "th" ? ALL : ALL_EN;

  const [active, setActive] = useState(activeAll);
  
  // Sync language toggle with active category tab
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(lang === "th" ? ALL : ALL_EN);
  }, [lang]);

  let filtered = artifacts;

  // Filter by category
  if (active !== ALL && active !== ALL_EN) {
    filtered = filtered.filter((a) => (lang === "th" ? a.category : a.categoryEn) === active);
  }

  // Filter by period (from timeline) if it exists
  if (periodParam) {
    filtered = filtered.filter((a) => a.period.includes(periodParam) || (a.periodEn && a.periodEn.includes(periodParam)));
  }

  return (
    <section id="gallery" style={{ background: "var(--bg-alt)", padding: "96px 0" }}>
      <div className="container">

        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span className="section-label">Collections</span>
          <h2 className="section-title" style={{ textAlign: "center" }}>
            {lang === "th" ? "โบราณวัตถุ" : "Artifacts"}
          </h2>
          <div className="divider" style={{ margin: "16px auto 20px" }} />
          <p className="section-sub" style={{ margin: "0 auto" }}>
            {lang === "th" 
              ? "สำรวจโบราณวัตถุจากหลากหลายยุคสมัย (เลือกเพื่อดูโมเดล 3 มิติแบบเต็มจอ)"
              : "Explore artifacts from various eras (Select to view 3D models in full screen)"}
          </p>
          {periodParam && (
            <div className="mt-4 inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-bold shadow-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              {lang === "th" ? `แสดงผลเฉพาะยุค: ${periodParam}` : `Filtering by era: ${periodParam}`}
              <Link href="/#gallery" onClick={() => window.history.replaceState(null, '', '/#gallery')} className="ml-2 text-amber-900 hover:text-red-600 transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </Link>
            </div>
          )}
        </div>

        {/* Filter Tabs */}
        {!periodParam && (
          <div
            className="gallery-filters-container"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              justifyContent: "center",
              marginBottom: "48px",
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                style={{
                  padding: "10px 24px",
                  borderRadius: "999px",
                  border: active === cat ? "none" : "1px solid var(--border)",
                  background: active === cat ? "var(--primary)" : "var(--bg-card)",
                  color: active === cat ? "#fff" : "var(--fg-muted)",
                  fontFamily: "inherit",
                  fontSize: ".9rem",
                  fontWeight: active === cat ? 700 : 500,
                  cursor: "pointer",
                  transition: "all .2s ease",
                  boxShadow: active === cat ? "0 4px 16px rgba(30,92,69,.25)" : "none",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  touchAction: "manipulation",
                }}
                className="active:scale-95 hover:-translate-y-0.5"
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {filtered.map((item, i) => (
            <div
              key={item.id}
              className="gallery-animate"
              style={{ animationDelay: `${(i % 6) * 70}ms` }}
            >
              <Link href={`/artifact/${item.id}`} style={{ textDecoration: "none" }}>
                <div
                  className="card gallery-card group"
                  style={{ overflow: "hidden", cursor: "pointer", height: "100%" }}
                >

                  {/* Preview Area (Image Only) */}
                  <div className="preview-area" style={{
                    position: "relative",
                    height: "220px",
                    overflow: "hidden",
                    background: "linear-gradient(145deg, #f0ebe3 0%, #e5ddd0 100%)",
                    borderBottom: "1px solid var(--border)",
                  }}>

                    {/* Image */}
                    <div style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      zIndex: 0,
                    }}>
                      <ArtifactImage src={item.image} alt={lang === "th" ? item.name : (item.nameEn || item.name)} lang={lang} />
                    </div>

                    {/* 3D icon badge (top-left) */}
                    <div style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      background: "rgba(30,92,69,.85)",
                      backdropFilter: "blur(6px)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 3,
                    }}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                        <line x1="12" y1="22.08" x2="12" y2="12" />
                      </svg>
                    </div>

                  </div>

                  {/* Card Body */}
                  <div style={{ padding: "16px 18px 20px" }}>

                    {/* Category badge */}
                    <span
                      className="badge"
                      style={{
                        background: `${categoryColors[lang === "th" ? item.category : (item.categoryEn || item.category)] ?? "#2E7D5A"}18`,
                        color: categoryColors[lang === "th" ? item.category : (item.categoryEn || item.category)] ?? "var(--primary)",
                        marginBottom: "8px",
                        fontSize: ".7rem",
                      }}
                    >
                      {lang === "th" ? item.category : (item.categoryEn || item.category)}
                    </span>

                    <h3 style={{
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: "var(--fg)",
                      marginBottom: "4px",
                    }}>
                      {lang === "th" ? (item.name !== "-" ? item.name : "ไม่ระบุชื่อ") : (item.nameEn !== "-" ? (item.nameEn || item.name) : "Unnamed")}
                    </h3>

                    {item.period !== "-" && (
                      <p style={{ fontSize: ".82rem", color: "var(--fg-muted)" }}>
                        {lang === "th" ? item.period : (item.periodEn || item.period)}
                      </p>
                    )}

                    {/* CTA Button */}
                    <div style={{ marginTop: "16px" }}>
                      <span className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-[#1E5C45] to-[#143D2E] text-white text-sm font-bold shadow-md shadow-[#1E5C45]/20 group-hover:shadow-lg group-hover:scale-[1.02] transition-all duration-300">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polygon points="10 8 16 12 10 16 10 8"></polygon>
                        </svg>
                        {lang === "th" ? "เข้าดูโมเดล 3 มิติ" : "View 3D Model"}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
        
        {filtered.length === 0 && (
          <div className="text-center text-amber-700 py-12 font-medium">
            {lang === "th" ? "ไม่พบโบราณวัตถุในหมวดหมู่นี้" : "No artifacts found in this category."}
          </div>
        )}

      </div>
    </section>
  );
}

export default function Gallery() {
  return (
    <Suspense fallback={<div className="h-96 flex items-center justify-center text-amber-800">Loading gallery...</div>}>
      <GalleryContent />
    </Suspense>
  );
}