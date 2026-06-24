"use client";

import FadeIn from "@/components/animation/FadeIn";

export default function AboutProject() {
  return (
    <section id="about" style={{ background: "var(--bg)", padding: "96px 0" }}>
      <div className="container">
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span className="section-label">About</span>
            <h2 className="section-title" style={{ textAlign: "center" }}>ความเป็นมาโครงการ</h2>
            <div className="divider" style={{ margin: "16px auto 0" }} />
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)",
              padding: "clamp(20px, 5vw, 48px) clamp(16px, 5vw, 52px)",
              boxShadow: "var(--shadow-md)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Decorative accent */}
            <div style={{
              position: "absolute",
              top: 0, left: 0,
              width: "4px",
              height: "100%",
              background: "linear-gradient(to bottom, var(--accent), var(--primary))",
              borderRadius: "4px 0 0 4px",
            }} />

            <p style={{
              fontSize: "1.1rem",
              lineHeight: 2,
              color: "var(--fg-muted)",
              maxWidth: "680px",
            }}>
              ตามพันธกิจของมหาวิทยาลัยราชภัฏสกลนคร
              ด้านการพัฒนาท้องถิ่น และการทำนุบำรุงศิลปวัฒนธรรม
              ได้พัฒนาระบบ <strong style={{ color: "var(--primary)" }}>พิพิธภัณฑ์เสมือนจริง (Virtual Museum)</strong>{" "}
              ร่วมกับเทคโนโลยี AR เพื่อเผยแพร่องค์ความรู้ด้านโบราณคดี
              ศิลปวัฒนธรรม และภูมิปัญญาท้องถิ่นของจังหวัดสกลนคร
              ให้สามารถเข้าถึงได้ทุกที่ทุกเวลา
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}