"use client";

import { Landmark, Box } from "lucide-react";

const objectives = [
  {
    icon: <Landmark size={28} />,
    title: "ยกระดับองค์ความรู้",
    body: "ยกระดับองค์ความรู้ด้านศิลปวัฒนธรรม โบราณคดี และภูมิปัญญาท้องถิ่น ให้อยู่ในรูปแบบดิจิทัลที่เข้าถึงได้ง่าย",
    color: "var(--primary)",
    bg: "rgba(30,92,69,.07)",
  },
  {
    icon: <Box size={28} />,
    title: "Virtual Museum + AR",
    body: "ส่งเสริมการเรียนรู้ผ่านโมเดล 3 มิติ และเทคโนโลยี AR สำหรับแหล่งเรียนรู้ของจังหวัดสกลนคร",
    color: "#8A6520",
    bg: "rgba(200,152,58,.08)",
  },
];

export default function Objectives() {
  return (
    <section id="objectives" style={{ background: "var(--bg-alt)", padding: "96px 0", position: "relative" }}>
      {/* Decorative gradient blur in background */}
      <div style={{
        position: "absolute",
        top: "20%",
        left: "50%",
        transform: "translateX(-50%)",
        width: "600px",
        height: "400px",
        background: "radial-gradient(circle, rgba(200,152,58,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
        zIndex: 0
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span className="section-label">Objectives</span>
          <h2 className="section-title" style={{ textAlign: "center" }}>วัตถุประสงค์</h2>
          <div className="divider" style={{ margin: "16px auto 0" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px" }}>
          {objectives.map((obj) => (
            <div
              key={obj.title}
              className="card glass group"
              style={{
                padding: "40px 32px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                transition: "all 0.4s ease",
              }}
            >
              <div style={{
                width: "64px", height: "64px",
                background: obj.bg,
                color: obj.color,
                borderRadius: "16px",
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: "24px",
                transition: "transform 0.4s ease, background-color 0.4s ease",
              }} className="group-hover:scale-110 group-hover:bg-white group-hover:shadow-lg">
                {obj.icon}
              </div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: obj.color, marginBottom: "16px" }}>
                {obj.title}
              </h3>
              <p style={{ fontSize: "1rem", color: "var(--fg-muted)", lineHeight: 1.8 }}>
                {obj.body}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}