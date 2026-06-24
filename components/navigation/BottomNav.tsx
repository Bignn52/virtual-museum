"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiHome, FiBox, FiBookOpen, FiInfo } from "react-icons/fi";

const menus = [
  { id: "home",      label: "หน้าแรก",  icon: FiHome },
  { id: "gallery",   label: "วัตถุ",    icon: FiBox },
  { id: "community", label: "ชุมชน",    icon: FiBookOpen },
  { id: "about",     label: "เกี่ยวกับ", icon: FiInfo },
];

export default function BottomNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    // Intersection observer — track active section
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.35 }
    );
    menus.forEach((m) => {
      const el = document.getElementById(m.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 999,
        transition: "transform .4s cubic-bezier(.25,.8,.25,1)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
          background: "rgba(255,255,255,.88)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,.6)",
          borderRadius: "999px",
          padding: "6px 8px",
          boxShadow: "0 8px 32px rgba(30,20,10,.18), 0 1px 0 rgba(255,255,255,.8) inset",
        }}
      >
        {menus.map((menu) => {
          const Icon = menu.icon;
          const isActive = active === menu.id;
          return (
            <Link
              key={menu.id}
              href={`#${menu.id}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 18px",
                borderRadius: "999px",
                fontSize: ".85rem",
                fontWeight: isActive ? 700 : 500,
                textDecoration: "none",
                transition: "all .3s ease",
                background: isActive ? "var(--primary)" : "transparent",
                color: isActive ? "#fff" : "var(--fg-muted)",
                boxShadow: isActive ? "0 4px 14px rgba(30,92,69,.35)" : "none",
              }}
            >
              <Icon size={17} />
              <span style={{ whiteSpace: "nowrap" }}>{menu.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}