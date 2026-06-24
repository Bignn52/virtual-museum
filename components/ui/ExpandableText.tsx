"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ExpandableTextProps {
  children: React.ReactNode;
  maxHeight?: string;
}

export default function ExpandableText({ children, maxHeight = "150px" }: ExpandableTextProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div style={{ position: "relative" }}>
      <motion.div
        initial={false}
        animate={{ height: isExpanded ? "auto" : maxHeight }}
        style={{
          overflow: "hidden",
          position: "relative",
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.8, 0.25, 1] }}
      >
        {children}
        
        {/* Gradient fade when collapsed */}
        <AnimatePresence>
          {!isExpanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "80px",
                background: "linear-gradient(to bottom, transparent, var(--bg-card))",
                pointerEvents: "none",
              }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          touchAction: "manipulation",
          marginTop: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          width: "100%",
          padding: "10px 0",
          background: "var(--bg-alt)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          color: "var(--primary)",
          fontWeight: 700,
          fontSize: "0.9rem",
          cursor: "pointer",
          transition: "all 0.2s",
        }}
        className="hover:bg-amber-50 active:scale-[0.98]"
      >
        {isExpanded ? (
          <>
            ซ่อนเนื้อหา
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15"></polyline>
            </svg>
          </>
        ) : (
          <>
            อ่านเพิ่มเติม
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </>
        )}
      </button>
    </div>
  );
}
