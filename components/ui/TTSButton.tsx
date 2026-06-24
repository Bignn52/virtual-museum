"use client";

import { useState, useEffect, useRef } from "react";

interface TTSButtonProps {
  text: string;
}

/**
 * Split Thai text into sentence-level chunks so the browser's
 * speech-synthesis engine never receives a block long enough to
 * trigger the Chrome ~15-second timeout / cancel bug.
 */
function splitThaiText(text: string): string[] {
  // Split on Thai sentence boundaries (spaces between sentences, newlines, common punctuation)
  const sentences = text.split(/(?<=[。\n])|(?<=\s{2,})/);
  
  const chunks: string[] = [];
  for (const raw of sentences) {
    const s = raw.trim();
    if (!s) continue;
    
    // If a sentence is still very long, split by spaces at ~120 char boundaries
    if (s.length > 120) {
      const words = s.split(/\s+/);
      let buf = "";
      for (const w of words) {
        if (buf.length + w.length + 1 > 120 && buf.length > 0) {
          chunks.push(buf.trim());
          buf = "";
        }
        buf += w + " ";
      }
      if (buf.trim()) chunks.push(buf.trim());
    } else {
      chunks.push(s);
    }
  }
  return chunks;
}

export default function TTSButton({ text }: TTSButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [supported, setSupported] = useState(true);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const chunksRef = useRef<string[]>([]);
  const idxRef = useRef(0);
  const stoppedRef = useRef(false);

  /* ── Load voices ── */
  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setTimeout(() => setSupported(false), 0);
      return;
    }

    const pickVoice = () => {
      const all = window.speechSynthesis.getVoices();
      const th = all.filter((v) => v.lang.startsWith("th"));
      voiceRef.current =
        th.find((v) => /google|premium|premwadee/i.test(v.name)) ??
        th[0] ??
        null;
    };

    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;

    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  /* ── Speak one chunk, then advance ── */
  function speakChunk(idx: number) {
    if (stoppedRef.current) return;
    if (idx >= chunksRef.current.length) {
      setIsPlaying(false);
      return;
    }

    const utt = new SpeechSynthesisUtterance(chunksRef.current[idx]);
    utt.lang = "th-TH";
    if (voiceRef.current) utt.voice = voiceRef.current;
    utt.rate = 1.0;
    utt.pitch = 1.0;
    utt.volume = 1.0;

    utt.onend = () => {
      idxRef.current = idx + 1;
      speakChunk(idx + 1);
    };

    // Only treat "not-allowed" or "network" as real errors.
    // Chrome fires a spurious "interrupted" error when cancel() is called
    // between chunks — we ignore that.
    utt.onerror = (e) => {
      if (e.error === "interrupted" || e.error === "canceled") return;
      setIsPlaying(false);
      stoppedRef.current = true;
    };

    window.speechSynthesis.speak(utt);
  }

  /* ── Toggle ── */
  const toggle = () => {
    if (!window.speechSynthesis) return;

    if (isPlaying) {
      stoppedRef.current = true;
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      stoppedRef.current = false;
      chunksRef.current = splitThaiText(text);
      idxRef.current = 0;
      setIsPlaying(true);
      speakChunk(0);
    }
  };

  if (!supported) return null;

  return (
    <button
      onClick={toggle}
      style={{ touchAction: "manipulation" }}
      className={`mt-4 flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all active:scale-95 ${
        isPlaying
          ? "bg-amber-600 text-white shadow-lg"
          : "bg-white text-amber-800 shadow-md border border-amber-100"
      }`}
    >
      {isPlaying ? (
        <>
          <svg className="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="6" y="6" width="4" height="12" rx="1" fill="currentColor" />
            <rect x="14" y="6" width="4" height="12" rx="1" fill="currentColor" />
          </svg>
          หยุดอ่าน
        </>
      ) : (
        <>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
          AI อ่านให้ฟัง
        </>
      )}
    </button>
  );
}
