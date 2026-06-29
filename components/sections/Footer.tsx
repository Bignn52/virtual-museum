"use client";

export default function Footer() {
  return (
    <footer style={{
      background: "var(--primary-dk, #143D2E)",
      color: "#fff",
      padding: "64px 0 40px",
    }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "40px",
          paddingBottom: "40px",
          borderBottom: "1px solid rgba(255,255,255,.12)",
        }}>
          {/* Brand */}
          <div>
            <div style={{
              fontSize: "1.3rem",
              fontWeight: 800,
              marginBottom: "12px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}>
              <span style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "36px", height: "36px",
                background: "rgba(200,152,58,.3)",
                color: "rgba(200,152,58,1)",
                borderRadius: "10px",
                fontSize: "1rem",
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22h20"/><path d="M2 6h20"/><path d="M4 6v12"/><path d="M20 6v12"/><path d="M8 6v12"/><path d="M16 6v12"/><path d="M12 6v12"/><path d="M12 2l10 4H2z"/></svg>
              </span>
              Virtual Museum
            </div>
            <p style={{ fontSize: ".88rem", color: "rgba(255,255,255,.55)", lineHeight: 1.8 }}>
              พิพิธภัณฑ์วัดกลางศรีเชียงใหม่<br />
              ชุมชนบ้านท่าวัด
            </p>
          </div>

          {/* Location */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: "14px", color: "rgba(255,255,255,.9)" }}>
              ที่ตั้ง
            </h4>
            <p style={{ fontSize: ".88rem", color: "rgba(255,255,255,.55)", lineHeight: 1.9 }}>
              ตำบลเหล่าปอแดง<br />
              อำเภอเมือง<br />
              จังหวัดสกลนคร
            </p>
          </div>

        </div>

        {/* Bottom */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "28px",
          flexWrap: "wrap",
          gap: "12px",
        }}>
          <span style={{ fontSize: ".8rem", color: "rgba(255,255,255,.35)" }}>
            ทีมท่าวัดใต้ สาขาวิชาคอมพิวเตอร์ คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏสกลนคร โทรศัพท์ 042-970021
          </span>
          <span style={{ fontSize: ".8rem", color: "rgba(255,255,255,.3)" }}>
            Virtual Museum v1.0
          </span>
        </div>
      </div>
    </footer>
  );
}