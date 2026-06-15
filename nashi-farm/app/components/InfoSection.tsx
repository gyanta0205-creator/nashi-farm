"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";

const infoItems = [
  {
    icon: <CalendarIcon />,
    title: "販売時期",
    content: [
      "【幸水】8月上旬〜8月下旬",
      "【豊水】8月下旬〜9月中旬",
      "【新高】9月下旬〜10月上旬",
    ],
    note: "※年によって時期が前後します。LINE登録でいち早くお知らせします。",
  },
  {
    icon: <ShopIcon />,
    title: "直売について",
    content: [
      "農園直売所にてお買い求めいただけます。",
      "収穫期間中は毎日販売（天候により休業あり）",
      "新鮮な梨をその場で選んでいただけます。",
    ],
    note: "※売り切れ次第終了となります。",
  },
  {
    icon: <PhoneIcon />,
    title: "予約について",
    content: [
      "数量限定のため、事前予約をおすすめします。",
      "LINEまたはお電話にてご予約ください。",
      "品種・数量・お受け取り日をお知らせください。",
    ],
    note: "※ご予約は販売開始前から受け付けております。",
  },
  {
    icon: <BoxIcon />,
    title: "発送について",
    content: [
      "全国発送（クール便）に対応しています。",
      "5kg箱・10kg箱からお選びいただけます。",
      "発送時期は品種の収穫に合わせてご案内します。",
    ],
    note: "※送料はお届け先により異なります。詳細はLINEでお問い合わせください。",
  },
];

export default function InfoSection() {
  const labelRef = useScrollReveal<HTMLDivElement>(0);
  const titleRef = useScrollReveal<HTMLHeadingElement>(100);

  return (
    <section id="info" className="py-24 px-6" style={{ backgroundColor: "#faf8f5" }}>
      <div className="max-w-4xl mx-auto">

        {/* セクションラベル */}
        <div ref={labelRef} className="reveal text-center mb-4">
          <span className="text-xs tracking-[0.32em] font-medium uppercase" style={{ color: "#4a7c59" }}>
            Customer Info
          </span>
        </div>

        <h2
          ref={titleRef}
          className="reveal font-mincho text-2xl sm:text-3xl font-medium text-center mb-4 leading-relaxed"
          style={{ color: "#1e2d1e" }}
        >
          お客様へのご案内
        </h2>
        <p className="reveal text-center text-base mb-14" style={{ color: "#7a8a7a" }}>
          直売・発送ともに対応しております。お気軽にご相談ください。
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {infoItems.map((item, i) => (
            <InfoCard key={item.title} item={item} delay={i * 100} />
          ))}
        </div>

        {/* 問い合わせ誘導 */}
        <div
          className="reveal mt-12 rounded-2xl p-8 text-center"
          style={{ backgroundColor: "#eaf2ec" }}
        >
          <p className="font-mincho text-lg font-medium mb-2" style={{ color: "#1e2d1e" }}>
            ご不明な点はLINEでお気軽にどうぞ
          </p>
          <p className="text-sm mb-6" style={{ color: "#4a5a4a" }}>
            販売時期・数量・発送に関するご相談はLINEが一番スムーズです。
          </p>
          <a
            href="https://line.me/R/ti/p/@your-line-id"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-medium transition-transform duration-200 hover:scale-105 active:scale-95"
            style={{ backgroundColor: "#06C755" }}
            aria-label="LINEで問い合わせる"
          >
            <LineIconSmall />
            LINEで問い合わせる
          </a>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  item,
  delay,
}: {
  item: (typeof infoItems)[0];
  delay: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>(delay);
  return (
    <div
      ref={ref}
      className="reveal bg-white rounded-2xl p-7"
      style={{ border: "1px solid #ddeadf" }}
    >
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: "#eaf2ec" }}
        >
          {item.icon}
        </div>
        <h3 className="font-medium text-base" style={{ color: "#1e2d1e" }}>
          {item.title}
        </h3>
      </div>
      <ul className="space-y-2 mb-4">
        {item.content.map((line, i) => (
          <li key={i} className="flex items-start gap-2 text-sm leading-relaxed" style={{ color: "#4a5a4a" }}>
            <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: "#6fa080" }} />
            {line}
          </li>
        ))}
      </ul>
      {item.note && (
        <p className="text-xs leading-relaxed" style={{ color: "#7a8a7a" }}>
          {item.note}
        </p>
      )}
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a7c59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}

function ShopIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a7c59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a7c59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.74a16 16 0 0 0 6.29 6.29l1.1-1.1a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a7c59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
      <line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  );
}

function LineIconSmall() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.105.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.629 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
    </svg>
  );
}
