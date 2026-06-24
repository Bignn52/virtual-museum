"use client";

import { motion } from "framer-motion";

const members = [
  { name: "ผู้ช่วยศาสตราจารย์ชาคริต ชาญชิตปรีชา", role: "หัวหน้าโครงการ" },
  { name: "ผู้ช่วยศาสตราจารย์ ดร.สมบูรณ์ ชาวชายโขง", role: "นักวิจัย" },
  { name: "ดร.พสุธา โกมลมาลย์", role: "นักวิจัย" },
];

export default function Team() {
  return (
    <section id="team" style={{ background: "var(--bg)", padding: "96px 0" }}>
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "48px" }}
        >
          <span className="section-label">Team</span>
          <h2 className="section-title" style={{ textAlign: "center" }}>คณะผู้ดำเนินโครงการ</h2>
          <div className="divider" style={{ margin: "16px auto 0" }} />
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px",
          maxWidth: "900px",
          margin: "0 auto",
        }}>
          {members.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)",
                padding: "28px 24px",
                textAlign: "center",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              {/* Avatar placeholder */}
              <div style={{
                width: "56px", height: "56px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, var(--primary), var(--accent))",
                margin: "0 auto 16px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.3rem",
                color: "#fff",
                fontWeight: 700,
              }}>
                {m.name.charAt(m.name.lastIndexOf(" ") + 1) || "ท"}
              </div>
              <div style={{ fontSize: ".95rem", fontWeight: 700, color: "var(--fg)", marginBottom: "6px", lineHeight: 1.5 }}>
                {m.name}
              </div>
              <div style={{
                fontSize: ".78rem",
                color: "var(--primary)",
                fontWeight: 600,
                background: "rgba(30,92,69,.08)",
                padding: "3px 12px",
                borderRadius: "999px",
                display: "inline-block",
              }}>
                {m.role}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          style={{ textAlign: "center", marginTop: "32px", color: "var(--fg-muted)", fontSize: ".9rem" }}
        >
          และคณะผู้ดำเนินงานโครงการ มหาวิทยาลัยราชภัฏสกลนคร
        </motion.p>

      </div>
    </section>
  );
}