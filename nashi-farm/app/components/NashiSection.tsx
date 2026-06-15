"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";

const varieties = [
  {
    name: "豊水",
    season: "8月下旬〜9月中旬",
    description: "果汁が豊富で甘みと酸味のバランスが絶妙。みずみずしく、梨らしいさっぱりとした味わいが人気です。",
    color: "#f5e6c8",
    textColor: "#8b6f47",
  },
  {
    name: "幸水",
    season: "8月上旬〜8月下旬",
    description: "甘みが強く、柔らかな果肉が特徴。早生品種で、夏の終わりにいち早く旬を楽しめます。",
    color: "#e8f0ea",
    textColor: "#2d5a3d",
  },
  {
    name: "新高",
    season: "9月下旬〜10月",
    description: "大玉で食べごたえ抜群。甘みが強く上品な風味で、贈り物にも喜ばれる秋の主力品種です。",
    color: "#f0e8d8",
    textColor: "#6b4f2a",
  },
];

export default function NashiSection() {
  const labelRef = useScrollReveal<HTMLDivElement>(0);
  const titleRef = useScrollReveal<HTMLHeadingElement>(100);

  return (
    <section id="nashi" className="py-24 px-6" style={{ backgroundColor: "#ffffff" }}>
      <div className="max-w-4xl mx-auto">

        {/* セクションラベル */}
        <div ref={labelRef} className="reveal text-center mb-4">
          <span className="text-xs tracking-[0.32em] font-medium uppercase" style={{ color: "#4a7c59" }}>
            Our Pears
          </span>
        </div>

        <h2
          ref={titleRef}
          className="reveal font-mincho text-2xl sm:text-3xl font-medium text-center mb-6 leading-relaxed"
          style={{ color: "#1e2d1e" }}
        >
          梨について
        </h2>

        <SectionDivider />

        {/* 品種カード */}
        <div className="grid sm:grid-cols-3 gap-6 mb-20">
          {varieties.map((v, i) => (
            <VarietyCard key={v.name} variety={v} delay={i * 120} />
          ))}
        </div>

        {/* 特徴・食べ方・収穫時期 */}
        <div className="grid md:grid-cols-3 gap-8">
          <InfoBlock
            delay={0}
            icon={<LeafIcon />}
            title="京丹後産の梨の特徴"
            body="標高差のある京丹後の気候が、昼夜の寒暖差をうみ、糖度の高い梨を育てます。豊かな自然のなかで育まれた果実はみずみずしく、上品な甘さが特徴です。"
          />
          <InfoBlock
            delay={120}
            icon={<ForkIcon />}
            title="おすすめの食べ方"
            body="よく冷やしてそのままどうぞ。皮をむいて薄切りにし、冷えたお皿に盛るとより一層おいしくいただけます。すりおろして豚肉と一緒に調理するのもおすすめです。"
          />
          <InfoBlock
            delay={240}
            icon={<CalendarIcon />}
            title="収穫時期"
            body="幸水は8月上旬から、豊水は8月下旬〜9月中旬、新高は9月下旬〜10月が旬です。品種によって時期が異なるため、LINEで旬の情報をお知らせしています。"
          />
        </div>
      </div>
    </section>
  );
}

function VarietyCard({
  variety,
  delay,
}: {
  variety: (typeof varieties)[0];
  delay: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>(delay);
  return (
    <div
      ref={ref}
      className="reveal rounded-2xl overflow-hidden"
      style={{ border: "1px solid #e8f0ea" }}
    >
      <div
        className="w-full aspect-square flex items-center justify-center"
        style={{ backgroundColor: variety.color }}
      >
        <img
          src={`https://placehold.jp/400x400.png?text=${variety.name}の写真`}
          alt={`${variety.name}の梨`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-mincho text-xl font-medium" style={{ color: "#1e2d1e" }}>
            {variety.name}
          </h3>
          <span
            className="text-xs px-2.5 py-1 rounded-full font-medium"
            style={{ backgroundColor: variety.color, color: variety.textColor }}
          >
            {variety.season}
          </span>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "#4a5a4a" }}>
          {variety.description}
        </p>
      </div>
    </div>
  );
}

function InfoBlock({
  icon,
  title,
  body,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  delay: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>(delay);
  return (
    <div ref={ref} className="reveal text-center px-2">
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
        style={{ backgroundColor: "#eaf2ec" }}
      >
        {icon}
      </div>
      <h3 className="font-medium text-base mb-3" style={{ color: "#1e2d1e" }}>
        {title}
      </h3>
      <p className="text-sm leading-[1.9]" style={{ color: "#4a5a4a" }}>
        {body}
      </p>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-3 mb-16">
      <div className="h-px w-16" style={{ backgroundColor: "#c8dece" }} />
      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#6fa080" }} />
      <div className="h-px w-16" style={{ backgroundColor: "#c8dece" }} />
    </div>
  );
}

function LeafIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4a7c59" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  );
}

function ForkIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4a7c59" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/>
      <path d="M7 2v20"/>
      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4a7c59" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}
