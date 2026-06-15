"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";

const LINE_URL = "https://line.me/R/ti/p/@your-line-id";

const benefits = [
  {
    icon: <BellIcon />,
    title: "販売開始のお知らせ",
    body: "品種ごとの販売開始日をLINEでいち早くお知らせします。売り切れ前にご予約いただけます。",
  },
  {
    icon: <LeafIcon />,
    title: "収穫状況のリアルタイム更新",
    body: "今年の出来栄えや収穫の様子を写真つきでお届け。農園の今をいつでもご覧いただけます。",
  },
  {
    icon: <GiftIcon />,
    title: "数量限定販売のご案内",
    body: "特選品・訳あり品など、LINE登録者だけに先行でご案内する限定情報をお届けします。",
  },
];

export default function LineSection() {
  const sectionRef = useScrollReveal<HTMLElement>(0);

  return (
    <section
      id="line"
      ref={sectionRef}
      className="reveal py-24 px-6"
      style={{
        background: "linear-gradient(160deg, #2d5a3d 0%, #1e3d28 60%, #162d1e 100%)",
      }}
    >
      <div className="max-w-3xl mx-auto">

        {/* 葉の装飾 */}
        <div className="text-center mb-6" aria-hidden="true">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mx-auto opacity-50">
            <path d="M24 3C24 3 42 12 42 30C42 39 33.5 45 24 45C14.5 45 6 39 6 30C6 12 24 3 24 3Z" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
            <path d="M24 6 Q24 25 24 45" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none"/>
          </svg>
        </div>

        {/* ヘッド */}
        <div className="text-center mb-14">
          <span className="text-xs tracking-[0.32em] font-medium uppercase" style={{ color: "rgba(163,209,172,0.9)" }}>
            Line Official Account
          </span>
          <h2 className="font-mincho text-2xl sm:text-3xl font-medium text-white mt-4 mb-4 leading-relaxed">
            LINEで旬の情報を
            <br />
            いち早くお届けします
          </h2>
          <p className="text-base" style={{ color: "rgba(255,255,255,0.72)" }}>
            登録料・費用は一切かかりません
          </p>
        </div>

        {/* 特典リスト */}
        <div className="grid sm:grid-cols-3 gap-5 mb-14">
          {benefits.map((b, i) => (
            <BenefitCard key={i} benefit={b} delay={i * 100} />
          ))}
        </div>

        {/* メインCTAボタン */}
        <div className="text-center">
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="line-btn-pulse inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full text-white font-medium text-xl shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            style={{ backgroundColor: "#06C755" }}
            aria-label="LINEで友だち追加して農園の最新情報を受け取る"
          >
            <LineIconLarge />
            LINE友だち追加（無料）
          </a>

          <p className="mt-5 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
            ボタンをタップするとLINEアプリが開きます
          </p>
        </div>

        {/* 下部の一言 */}
        <div
          className="mt-14 rounded-2xl px-8 py-6 text-center"
          style={{ backgroundColor: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
        >
          <p className="font-mincho text-base text-white/85 leading-relaxed italic">
            「旬の梨がとれたら、真っ先にお知らせしたい。<br className="hidden sm:block" />
            そんな想いでLINEをはじめました。」
          </p>
          <p className="text-sm mt-3" style={{ color: "rgba(255,255,255,0.5)" }}>— ○○農園一同</p>
        </div>
      </div>
    </section>
  );
}

function BenefitCard({
  benefit,
  delay,
}: {
  benefit: (typeof benefits)[0];
  delay: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>(delay);
  return (
    <div
      ref={ref}
      className="reveal rounded-2xl p-6 text-center"
      style={{
        backgroundColor: "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
        style={{ backgroundColor: "rgba(163,209,172,0.15)" }}
      >
        {benefit.icon}
      </div>
      <h3 className="font-medium text-sm mb-3 text-white leading-relaxed">
        {benefit.title}
      </h3>
      <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
        {benefit.body}
      </p>
    </div>
  );
}

function BellIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(163,209,172,0.9)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(163,209,172,0.9)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  );
}

function GiftIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(163,209,172,0.9)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 12 20 22 4 22 4 12"/>
      <rect x="2" y="7" width="20" height="5"/>
      <line x1="12" y1="22" x2="12" y2="7"/>
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
    </svg>
  );
}

function LineIconLarge() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.105.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.629 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
    </svg>
  );
}
