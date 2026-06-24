"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background Layer */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Image
          src="/images/museum.jpg"
          alt="พิพิธภัณฑ์วัดกลางศรีเชียงใหม่"
          fill
          priority
          style={{ objectFit: "cover" }}
        />
        {/* Gradient Overlay — dark semi-transparent at top, fading to solid cream at bottom */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(30, 25, 20, 0.5) 0%, rgba(40, 30, 25, 0.3) 60%, #F5F0E8 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 text-center text-white"
        style={{ paddingTop: "clamp(120px, 16vh, 160px)", paddingBottom: "clamp(80px, 14vh, 120px)" }}
      >

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{
            fontSize: "clamp(1.8rem, 5.5vw, 4rem)",
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: "1.2rem",
            letterSpacing: "-.01em",
            color: "#ffffff",
            textShadow: "0px 4px 20px rgba(0, 0, 0, 0.8), 0px 2px 4px rgba(0, 0, 0, 0.5)",
          }}
        >
          พิพิธภัณฑ์
          <br />
          <span style={{ color: "#EED180" }}>วัดกลางศรีเชียงใหม่</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{
            maxWidth: "520px",
            margin: "0 auto 2rem",
            fontSize: "clamp(.88rem, 2.2vw, 1.05rem)",
            color: "#ffffff",
            textShadow: "0px 2px 10px rgba(0, 0, 0, 0.8)",
            lineHeight: 1.9,
          }}
        >
          สัมผัสโบราณวัตถุและมรดกทางวัฒนธรรมของชุมชนบ้านท่าวัด
          ผ่านโมเดล 3 มิติเสมือนจริง ตำบลเหล่าปอแดง จังหวัดสกลนคร
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
          }}
        >
          <a href="#gallery" className="hero-btn-primary" style={{ touchAction: "manipulation", fontWeight: 800 }}>
            สำรวจโบราณวัตถุ
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "4px" }}>
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        style={{
          position: "absolute",
          bottom: "28px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          color: "rgba(100,85,65,.5)",
          zIndex: 10,
        }}
      >
        <span style={{ fontSize: ".65rem", letterSpacing: ".15em", textTransform: "uppercase" }}>Scroll</span>
        <div style={{
          width: "22px", height: "34px",
          border: "2px solid rgba(100,85,65,.4)",
          borderRadius: "11px",
          display: "flex",
          justifyContent: "center",
          paddingTop: "5px",
        }}>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            style={{ width: "3px", height: "3px", borderRadius: "50%", background: "rgba(100,85,65,.6)" }}
          />
        </div>
      </motion.div>
    </section>
  );
}