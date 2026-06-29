"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

import { useLanguage } from "@/components/providers/LanguageProvider";

const menusTh = [
  { id: "home",      label: "หน้าแรก",    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> },
  { id: "gallery",   label: "โบราณวัตถุ", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 0 0 9-9c0-3.5-3-9-9-9s-9 5.5-9 9a9 9 0 0 0 9 9z"/><path d="M8 7v4"/><path d="M16 7v4"/><path d="M12 7v4"/><path d="M8 15h8"/></svg> },
  { id: "community", label: "บริบทชุมชน",  icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22h20"/><path d="M17 2v20"/><path d="M7 12v10"/><path d="M17 12H7"/><path d="M2 12h5"/><path d="M12 12v10"/><path d="M12 2h5v10"/><path d="M7 2h5v10"/></svg> },
  { id: "museum",    label: "เกี่ยวกับ",  icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg> },
];

const menusEn = [
  { id: "home",      label: "Home",       icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> },
  { id: "gallery",   label: "Artifacts",  icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 0 0 9-9c0-3.5-3-9-9-9s-9 5.5-9 9a9 9 0 0 0 9 9z"/><path d="M8 7v4"/><path d="M16 7v4"/><path d="M12 7v4"/><path d="M8 15h8"/></svg> },
  { id: "community", label: "Community",  icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22h20"/><path d="M17 2v20"/><path d="M7 12v10"/><path d="M17 12H7"/><path d="M2 12h5"/><path d="M12 12v10"/><path d="M12 2h5v10"/><path d="M7 2h5v10"/></svg> },
  { id: "museum",    label: "About",      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg> },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { lang, toggleLang } = useLanguage();
  const menus = lang === "th" ? menusTh : menusEn;
  const isArtifactPage = pathname.startsWith("/artifact");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  if (isArtifactPage) return null;

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: isScrolled ? "10px" : "20px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 999,
          width: "calc(100% - 40px)",
          maxWidth: "1000px",
          transition: "all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)",
          background: isScrolled ? "rgba(255, 255, 255, 0.85)" : "rgba(255, 255, 255, 0.15)",
          backdropFilter: isScrolled ? "blur(20px)" : "blur(10px)",
          WebkitBackdropFilter: isScrolled ? "blur(20px)" : "blur(10px)",
          boxShadow: isScrolled ? "0 10px 40px rgba(30,20,10,0.08)" : "0 4px 20px rgba(0,0,0,0.05)",
          border: isScrolled ? "1px solid rgba(255, 255, 255, 0.5)" : "1px solid rgba(255, 255, 255, 0.2)",
          borderRadius: "24px",
          padding: "8px 12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          
          {/* ─── Logos ─── */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", paddingLeft: "8px" }}>
            {["/logos/logo1.png", "/logos/logo2.png", "/logos/logo3.png"].map((src, i) => (
              <div
                key={i}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: isScrolled ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  padding: "4px",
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

          {/* ─── Desktop Menu ─── */}
          <div className="navbar-desktop-menu" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {menus.map((menu) => (
              <Link
                key={menu.id}
                href={`/#${menu.id}`}
                style={{
                  padding: "10px 20px",
                  borderRadius: "16px",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: isScrolled ? "var(--fg)" : "#fff",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                className="hover:bg-white/40 hover:shadow-sm"
              >
                {menu.label}
              </Link>
            ))}
            
            <a 
              href="https://drive.google.com/file/d/1HaJjR3-DR2SmMzWX6qauv2QwgZD-aVzQ/view?usp=drivesdk" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                marginLeft: "8px",
                padding: "8px 16px",
                borderRadius: "16px",
                fontSize: "0.85rem",
                fontWeight: 700,
                color: "#fff",
                background: "var(--accent)",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                transition: "all 0.2s",
                boxShadow: "0 2px 10px rgba(200,152,58,.4)"
              }}
              className="hover:bg-amber-500 hover:scale-105"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              {lang === "th" ? "โหลดแอป AR" : "AR App"}
            </a>

            <button 
              onClick={toggleLang}
              style={{
                marginLeft: "8px",
                padding: "8px 12px",
                borderRadius: "16px",
                fontSize: "0.85rem",
                fontWeight: 700,
                color: isScrolled ? "var(--primary)" : "#fff",
                background: isScrolled ? "rgba(30, 92, 69, 0.1)" : "rgba(255, 255, 255, 0.2)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              className="hover:bg-white/40"
            >
              {lang === "th" ? "EN" : "TH"}
            </button>
          </div>

          {/* ─── Mobile Toggle Button ─── */}
          <button
            className="navbar-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              width: "44px", height: "44px",
              display: "none",
              alignItems: "center",
              justifyContent: "center",
              border: "none",
              borderRadius: "16px",
              background: isScrolled ? "var(--primary)" : "rgba(255,255,255,0.2)",
              color: isScrolled ? "#fff" : "#fff",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {mobileMenuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="4" y1="18" x2="20" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* ─── Mobile Menu Overlay ─── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.8, 0.25, 1] }}
            style={{
              position: "fixed",
              top: 0, left: 0, right: 0, bottom: 0,
              background: "rgba(245, 240, 232, 0.96)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              zIndex: 998,
              padding: "110px 24px 40px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {menus.map((menu, idx) => (
                <motion.div
                  key={menu.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.4 }}
                >
                  <Link
                    href={`/#${menu.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      padding: "18px 20px",
                      background: "#fff",
                      borderRadius: "20px",
                      textDecoration: "none",
                      color: "var(--fg)",
                      fontSize: "1.15rem",
                      fontWeight: 700,
                      boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                      border: "1px solid rgba(0,0,0,0.02)",
                    }}
                  >
                    <span style={{ display: "flex", color: "var(--primary)" }}>{menu.icon}</span>
                    {menu.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div style={{ marginTop: "auto", textAlign: "center", paddingBottom: "20px" }}>
              <a 
                href="https://drive.google.com/file/d/1HaJjR3-DR2SmMzWX6qauv2QwgZD-aVzQ/view?usp=drivesdk" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  padding: "12px 24px",
                  borderRadius: "20px",
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "#fff",
                  background: "var(--accent)",
                  textDecoration: "none",
                  marginBottom: "12px",
                  width: "100%",
                  boxShadow: "0 4px 12px rgba(200,152,58,.3)"
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                {lang === "th" ? "ดาวน์โหลดแอป AR" : "Download AR App"}
              </a>

              <button 
                onClick={toggleLang}
                style={{
                  padding: "10px 24px",
                  borderRadius: "20px",
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "var(--primary)",
                  background: "rgba(30, 92, 69, 0.1)",
                  border: "none",
                  cursor: "pointer",
                  marginBottom: "16px",
                  width: "100%",
                }}
              >
                {lang === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
              </button>
              <p style={{ fontSize: "0.85rem", color: "var(--fg-muted)", fontWeight: 600 }}>
                {lang === "th" ? "พิพิธภัณฑ์วัดกลางศรีเชียงใหม่" : "Wat Klang Sri Chiang Mai Museum"}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
