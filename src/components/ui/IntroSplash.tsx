"use client";

import { useEffect, useState } from "react";

const KEY = "tondel-intro-seen";

export function IntroSplash() {
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
      sessionStorage.setItem(KEY, "1");
    } catch {}
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShow(true);
    const out = window.setTimeout(() => setLeaving(true), 3200);
    const end = window.setTimeout(() => setShow(false), 3900);
    return () => { window.clearTimeout(out); window.clearTimeout(end); };
  }, []);

  useEffect(() => {
    if (!show) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = old; };
  }, [show]);

  if (!show) return null;
  const skip = () => { setLeaving(true); window.setTimeout(() => setShow(false), 500); };

  return (
    <div
      role="presentation"
      onClick={skip}
      className={`fixed inset-0 z-[2147483647] flex cursor-pointer flex-col items-center justify-center bg-white transition-opacity duration-700 ${leaving ? "opacity-0" : "opacity-100"}`}
    >
      <svg viewBox="0 0 900 260" className="w-[88vw] max-w-[760px]" aria-label="TONDEL">
        <defs>
          <linearGradient id="tondel-ink" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="55%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="tondel-maroon" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#3d0c1a" />
            <stop offset="50%" stopColor="#8e1f3e" />
            <stop offset="100%" stopColor="#5a1426" />
          </linearGradient>
        </defs>
        <text x="50%" y="62%" textAnchor="middle" className="tondel-ink-text">Tondel</text>
        <path d="M250 205 C 380 230, 560 230, 680 196" className="tondel-ink-swash" />
      </svg>
      <p className="tondel-ink-tag mt-2 text-[11px] font-semibold uppercase tracking-[.45em] text-[#6b1430] sm:text-sm">Smart Choices, Smarter Living</p>
      <style>{`
        .tondel-ink-text{font-family:var(--font-script),'Brush Script MT',cursive;font-size:190px;font-weight:700;fill:url(#tondel-ink);fill-opacity:0;stroke:#1d4ed8;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1400;stroke-dashoffset:1400;animation:tondelDraw 2s cubic-bezier(.6,.05,.4,1) forwards,tondelFill .7s ease 1.7s forwards}
        .tondel-ink-swash{fill:none;stroke:url(#tondel-maroon);stroke-width:7;stroke-linecap:round;stroke-dasharray:480;stroke-dashoffset:480;animation:tondelSwash .7s ease-out 2.1s forwards}
        .tondel-ink-tag{opacity:0;transform:translateY(8px);animation:tondelTag .6s ease 2.4s forwards}
        @keyframes tondelDraw{to{stroke-dashoffset:0}}
        @keyframes tondelFill{to{fill-opacity:1;stroke-width:0}}
        @keyframes tondelSwash{to{stroke-dashoffset:0}}
        @keyframes tondelTag{to{opacity:1;transform:none}}
      `}</style>
    </div>
  );
}
