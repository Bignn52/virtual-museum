"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import Link from "next/link";

const eras = [
  { year: "2,300–1,800 ปีก่อน", yearEn: "2,300-1,800 Years Ago", label: "ก่อนประวัติศาสตร์", labelEn: "Prehistoric", color: "#6D4C41", dot: "#A1887F", value: "ก่อนประวัติศาสตร์" },
  { year: "พ.ศ. 1100–1600", yearEn: "1100-1600 BE", label: "ยุควัฒนธรรมทวารวดี", labelEn: "Dvaravati Culture", color: "#2E7D5A", dot: "#66BB6A", value: "ทวารวดี" },
  { year: "พ.ศ. 1600–1800", yearEn: "1600-1800 BE", label: "ยุควัฒนธรรมล้านช้าง", labelEn: "Lan Xang Culture", color: "#1565C0", dot: "#42A5F5", value: "ล้านช้าง" },
  { year: "พ.ศ. 2300–ปัจจุบัน", yearEn: "2300 BE - Present", label: "ยุครัตนโกสินทร์", labelEn: "Rattanakosin Period", color: "#7B1FA2", dot: "#CE93D8", value: "รัตนโกสินทร์" },
];

export default function Timeline() {
  const { lang } = useLanguage();

  return (
    <section id="timeline" style={{ background: "var(--bg-alt)", padding: "96px 0" }}>
      <div className="container">

        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <span className="section-label">{lang === "th" ? "History" : "History"}</span>
          <h2 className="section-title" style={{ textAlign: "center" }}>{lang === "th" ? "ลำดับพัฒนาการทางประวัติศาสตร์" : "Historical Development Timeline"}</h2>
          <div className="divider" style={{ margin: "16px auto 0" }} />
          <p className="section-sub" style={{ margin: "16px auto 0" }}>
            {lang === "th" ? "คลิกที่ยุคสมัยเพื่อดูโบราณวัตถุในยุคนั้น" : "Click on an era to view its artifacts"}
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative", maxWidth: "680px", margin: "0 auto" }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute",
            left: "22px",
            top: "12px",
            bottom: "12px",
            width: "2px",
            background: "var(--border)",
          }} />

          {eras.map((era, i) => (
            <Link
              href={`/#gallery?period=${encodeURIComponent(era.value)}`}
              key={era.label}
              style={{
                display: "flex",
                gap: "24px",
                alignItems: "flex-start",
                marginBottom: i < eras.length - 1 ? "32px" : 0,
                position: "relative",
                textDecoration: "none",
              }}
              className="group"
            >
              {/* Dot */}
              <div style={{
                flexShrink: 0,
                width: "46px", height: "46px",
                borderRadius: "50%",
                background: era.dot + "22",
                border: `2px solid ${era.dot}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                zIndex: 1,
                transition: "all 0.3s",
              }} className="group-hover:scale-110 group-hover:bg-white">
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: era.dot }} />
              </div>

              {/* Content */}
              <div style={{
                flex: 1,
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-sm)",
                padding: "18px 22px",
                boxShadow: "var(--shadow-sm)",
                transition: "all 0.3s",
              }} className="group-hover:-translate-y-1 group-hover:shadow-md group-hover:border-gray-300">
                <div style={{ fontSize: ".75rem", color: "var(--fg-muted)", marginBottom: "4px", fontWeight: 500 }}>
                  {lang === "th" ? era.year : era.yearEn}
                </div>
                <div style={{ fontSize: "1rem", fontWeight: 700, color: era.color }}>
                  {lang === "th" ? era.label : era.labelEn}
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}