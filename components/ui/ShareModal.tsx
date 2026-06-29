"use client";

import { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  lang: "th" | "en";
}

export default function ShareModal({ isOpen, onClose, title, lang }: ShareModalProps) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUrl(window.location.href);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (navigator as any).share({
          title: title,
          url: url
        });
      } catch (err) {
        console.error("Share failed", err);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden"
        style={{ animation: "scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        <style>{`
          @keyframes scaleUp {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
        `}</style>
        
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
          <h3 className="font-bold text-gray-800">
            {lang === "th" ? "แชร์ 3D โมเดลนี้" : "Share this 3D Model"}
          </h3>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 text-gray-500 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        
        <div className="p-6 flex flex-col items-center gap-6">
          <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
            {url && (
              <QRCodeSVG 
                value={url} 
                size={200}
                level="M"
                includeMargin={false}
                imageSettings={{
                  src: "/logos/logo2.png", // Center logo
                  x: undefined,
                  y: undefined,
                  height: 40,
                  width: 40,
                  excavate: true,
                }}
              />
            )}
          </div>
          
          <p className="text-sm text-center text-gray-500 font-medium px-4">
            {lang === "th" 
              ? "สแกน QR Code เพื่อเปิดดูโมเดล 3 มิติ และใช้งาน AR บนโทรศัพท์มือถือของคุณ" 
              : "Scan the QR Code to view the 3D model and use AR on your mobile phone"}
          </p>
          
          <div className="w-full flex flex-col gap-3">
            {typeof navigator !== "undefined" && "share" in navigator && (
              <button 
                onClick={handleNativeShare}
                className="w-full py-3 bg-[#1E5C45] hover:bg-[#143D2E] text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                {lang === "th" ? "แชร์ไปยังแอปอื่น" : "Share via App"}
              </button>
            )}
            
            <button 
              onClick={handleCopy}
              className={`w-full py-3 font-bold rounded-xl transition-colors flex items-center justify-center gap-2 ${
                copied 
                  ? "bg-green-100 text-green-700 border border-green-200" 
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200"
              }`}
            >
              {copied ? (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  {lang === "th" ? "คัดลอกลิงก์แล้ว!" : "Link Copied!"}
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                  {lang === "th" ? "คัดลอกลิงก์" : "Copy Link"}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
