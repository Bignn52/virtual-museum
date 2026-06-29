"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroOverlay() {
  const [show, setShow] = useState(false);

  const closeIntro = () => {
    setShow(false);
    sessionStorage.setItem("hasSeenIntro", "true");
  };

  useEffect(() => {
    // Check if user has already seen the intro in this session
    const hasSeenIntro = sessionStorage.getItem("hasSeenIntro");
    if (!hasSeenIntro) {
      setShow(true);
      // Auto-hide after 5 seconds
      const timer = setTimeout(() => {
        closeIntro();
      }, 5000);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-amber-50/95 backdrop-blur-md flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center gap-8"
          >
            <div className="flex items-center gap-6 md:gap-12">
              {["/logos/logo1.png", "/logos/logo2.png", "/logos/logo3.png"].map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.2, duration: 0.6 }}
                  className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-full shadow-xl flex items-center justify-center p-4 border border-amber-100"
                >
                  <img
                    src={src}
                    alt={`Logo ${i + 1}`}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-center mt-4"
            >
              <h1 className="text-2xl md:text-4xl font-bold text-amber-900 mb-2 font-sarabun">
                Virtual Museum
              </h1>
              <p className="text-amber-700 font-medium">พิพิธภัณฑ์วัดกลางศรีเชียงใหม่</p>
            </motion.div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            onClick={closeIntro}
            className="absolute bottom-12 px-6 py-2 rounded-full border-2 border-amber-600/30 text-amber-800 font-semibold hover:bg-amber-100 transition-colors"
          >
            เข้าสู่เว็บไซต์
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
