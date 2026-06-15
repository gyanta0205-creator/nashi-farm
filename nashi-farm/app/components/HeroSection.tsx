"use client";

import { useEffect, useRef } from "react";

const LINE_URL = "https://line.me/R/ti/p/@your-line-id";
const MAP_URL = "https://maps.google.com/?q=京都府京丹後市○○農園";

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(22px)";
    const timer = setTimeout(() => {
      el.style.transition = "opacity 1.1s cubic-bezier(0.22,1,0.36,1), transform 1.1s cubic-bezier(0.22,1,0.36,1)";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-svh flex items-center justify-center overflow-hidden">
      {/* 背景画像 */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('https://placehold.jp/1920x1080.png?text=梨畑の写真（ここに差し替え）')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          filter: "brightness(0.52)",
        }}
        aria-hidden="true"
      />

      {/* グラデーションオーバーレイ */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(170deg, rgba(30,60,35,0.25) 0%, rgba(25,55,30,0.55) 55%, rgba(15,40,20,0.75) 100%)",
        }}
        aria-hidden="true"
      />

      {/* 右上の葉の装飾 */}
      <div className="absolute top-0 right-0 w-48 h-48 opacity-15 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M180 20C180 20 200 100 140 150C100 185 40 180 20 180C20 180 60 130 90 100C120 70 160 40 180 20Z" fill="white"/>
          <path d="M180 20 Q130 100 20 180" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" fill="none"/>
          <path d="M120 60 Q105 120 70 160" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none"/>
          <path d="M150 40 Q120 110 60 155" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none"/>
        </svg>
      </div>

      {/* メインコンテンツ */}
      <div ref={contentRef} className="relative z-10 text-center text-white px-6 max-w-xl mx-auto w-full">

        {/* ラベルバッジ */}
        <p
          className="inline-block text-xs font-light tracking-[0.28em] mb-7 px-5 py-2 rounded-full"
          style={{
            border: "1px solid rgba(255,255,255,0.38)",
            color: "rgba(255,255,255,0.88)",
            backdropFilter: "blur(4px)",
          }}
        >
          京都府京丹後市 ｜ 家族農園
        </p>

        {/* メインキャッチコピー */}
        <h1
          className="font-mincho text-3xl sm:text-4xl font-medium leading-[1.75] mb-4"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,0.4)" }}
        >
          京丹後の自然の中で育った
          <br />
          梨をお届けします
        </h1>

        {/* サブコピー */}
        <p
          className="text-lg sm:text-xl font-light mb-10 tracking-wide"
          style={{ color: "rgba(255,255,255,0.82)", textShadow: "0 1px 8px rgba(0,0,0,0.35)" }}
        >
          家族で大切に育てた旬の梨
        </p>

        {/* CTAボタン */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="line-btn-pulse flex items-center justify-center gap-3 px-8 py-4 rounded-full text-white font-medium text-lg transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            style={{ backgroundColor: "#06C755" }}
            aria-label="LINEで友だち追加する"
          >
            <LineIcon />
            LINE友だち追加
          </a>

          <a
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-full font-medium text-lg border-2 border-white/60 text-white transition-all duration-200 hover:bg-white/12 hover:border-white active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            style={{ backdropFilter: "blur(4px)" }}
            aria-label="Googleマップで農園の場所を確認する"
          >
            <MapPinIcon />
            Googleマップで見る
          </a>
        </div>

        {/* スクロールインジケーター */}
        <div className="mt-16 flex flex-col items-center gap-2 opacity-55" aria-hidden="true">
          <span className="text-xs tracking-[0.3em] text-white/70">SCROLL</span>
          <div className="relative w-px h-10 overflow-hidden" style={{ background: "rgba(255,255,255,0.25)" }}>
            <div className="scroll-line absolute inset-0" />
          </div>
        </div>
      </div>
    </section>
  );
}

function LineIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.105.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.629 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}
