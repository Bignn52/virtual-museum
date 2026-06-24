"use client";

const objectives = [
  {
    icon: "🏛️",
    title: "ยกระดับองค์ความรู้",
    body: "ยกระดับองค์ความรู้ด้านศิลปวัฒนธรรม โบราณคดี และภูมิปัญญาท้องถิ่น ให้อยู่ในรูปแบบดิจิทัลที่เข้าถึงได้ง่าย",
    color: "var(--primary)",
    bg: "rgba(30,92,69,.07)",
  },
  {
    icon: "🔮",
    title: "Virtual Museum + AR",
    body: "ส่งเสริมการเรียนรู้ผ่านโมเดล 3 มิติ และเทคโนโลยี AR สำหรับแหล่งเรียนรู้ของจังหวัดสกลนคร",
    color: "#8A6520",
    bg: "rgba(200,152,58,.08)",
  },
];

export default function Objectives() {
  return (
    <section id="objectives" style={{ background: "var(--bg-alt)", padding: "96px 0" }}>
      <div className="container">

        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span className="section-label">Objectives</span>
          <h2 className="section-title" style={{ textAlign: "center" }}>วัตถุประสงค์</h2>
          <div className="divider" style={{ margin: "16px auto 0" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
          {objectives.map((obj) => (
            <div
              key={obj.title}
              className="card"
              style={{
                padding: "36px 32px",
              }}
            >
              <div style={{
                width: "52px", height: "52px",
                background: obj.bg,
                borderRadius: "14px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.6rem",
                marginBottom: "20px",
              }}>
                {obj.icon}
              </div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: obj.color, marginBottom: "12px" }}>
                {obj.title}
              </h3>
              <p style={{ fontSize: ".95rem", color: "var(--fg-muted)", lineHeight: 1.85 }}>
                {obj.body}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}