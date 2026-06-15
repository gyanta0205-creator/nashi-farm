"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";

const commitments = [
  {
    title: "土づくりから始まる梨づくり",
    heading: "土が命",
    body: "良い梨は良い土から生まれます。堆肥を丁寧に混ぜ込み、何年もかけて育てた土壌が私たちの財産です。農薬に頼らず、土の力を最大限に引き出す栽培を心がけています。",
    image: "https://placehold.jp/600x450.png?text=土づくりの写真",
    imageAlt: "堆肥を混ぜ込む畑の様子",
  },
  {
    title: "手をかける栽培方法",
    heading: "ひとつひとつ、手作業で",
    body: "摘果（てきか）から袋かけまで、一本の木に実る梨はすべて手作業で管理します。機械化できない部分も多いですが、だからこそお届けできる品質があると信じています。",
    image: "https://placehold.jp/600x450.png?text=栽培作業の写真",
    imageAlt: "梨の袋かけ作業の様子",
  },
  {
    title: "厳しい品質管理",
    heading: "選び抜いた梨だけ",
    body: "収穫した梨は一玉ずつ目で確認し、傷や形に問題のあるものは出荷しません。食べてもらうお客様の顔を思い浮かべながら、丁寧に選別しています。",
    image: "https://placehold.jp/600x450.png?text=品質確認の写真",
    imageAlt: "梨を一玉ずつ確認している様子",
  },
  {
    title: "収穫への想い",
    heading: "実るまで待つ、それだけ",
    body: "早く出荷しようとせず、梨が十分に熟すのを待ちます。一年の苦労が実る瞬間、畑に立つたびに「今年も良い梨ができた」と思えることが私たちの誇りです。",
    image: "https://placehold.jp/600x450.png?text=収穫の写真",
    imageAlt: "完熟した梨を収穫している様子",
  },
];

export default function CommitmentSection() {
  const labelRef = useScrollReveal<HTMLDivElement>(0);
  const titleRef = useScrollReveal<HTMLHeadingElement>(100);

  return (
    <section id="commitment" className="py-24 px-6" style={{ backgroundColor: "#faf8f5" }}>
      <div className="max-w-4xl mx-auto">

        {/* セクションラベル */}
        <div ref={labelRef} className="reveal text-center mb-4">
          <span className="text-xs tracking-[0.32em] font-medium uppercase" style={{ color: "#4a7c59" }}>
            Our Commitment
          </span>
        </div>

        <h2
          ref={titleRef}
          className="reveal font-mincho text-2xl sm:text-3xl font-medium text-center mb-16 leading-relaxed"
          style={{ color: "#1e2d1e" }}
        >
          農園のこだわり
        </h2>

        <div className="space-y-20">
          {commitments.map((item, i) => (
            <CommitmentItem key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CommitmentItem({
  item,
  index,
}: {
  item: (typeof commitments)[0];
  index: number;
}) {
  const imgRef = useScrollReveal<HTMLDivElement>(0);
  const textRef = useScrollReveal<HTMLDivElement>(150);
  const isEven = index % 2 === 0;

  return (
    <div className={`grid md:grid-cols-2 gap-10 md:gap-14 items-center ${isEven ? "" : "md:[&>*:first-child]:order-2"}`}>
      {/* 画像 */}
      <div ref={imgRef} className="reveal">
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
          <img
            src={item.image}
            alt={item.imageAlt}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* ラベル */}
          <div
            className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-medium"
            style={{ backgroundColor: "rgba(74,124,89,0.9)", color: "white" }}
          >
            {item.title}
          </div>
        </div>
      </div>

      {/* テキスト */}
      <div ref={textRef} className="reveal">
        <div className="w-8 h-0.5 mb-6" style={{ backgroundColor: "#6fa080" }} />
        <h3
          className="font-mincho text-xl sm:text-2xl font-medium mb-5 leading-relaxed"
          style={{ color: "#1e2d1e" }}
        >
          {item.heading}
        </h3>
        <p className="text-base leading-[1.95]" style={{ color: "#4a5a4a" }}>
          {item.body}
        </p>
      </div>
    </div>
  );
}
