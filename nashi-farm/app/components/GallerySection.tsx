"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";

const photos = [
  {
    src: "https://placehold.jp/600x600.png?text=梨畑の風景",
    alt: "緑豊かな梨畑の風景",
    label: "梨畑",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://placehold.jp/400x300.png?text=収穫風景",
    alt: "梨の収穫作業の様子",
    label: "収穫風景",
    span: "",
  },
  {
    src: "https://placehold.jp/400x300.png?text=家族写真",
    alt: "農園の家族写真",
    label: "家族",
    span: "",
  },
  {
    src: "https://placehold.jp/400x300.png?text=梨のアップ",
    alt: "完熟した梨のアップ写真",
    label: "旬の梨",
    span: "",
  },
  {
    src: "https://placehold.jp/400x300.png?text=直売所の様子",
    alt: "農園の直売所",
    label: "直売所",
    span: "",
  },
];

export default function GallerySection() {
  const labelRef = useScrollReveal<HTMLDivElement>(0);
  const titleRef = useScrollReveal<HTMLHeadingElement>(100);
  const gridRef = useScrollReveal<HTMLDivElement>(200);

  return (
    <section id="gallery" className="py-24 px-6" style={{ backgroundColor: "#ffffff" }}>
      <div className="max-w-4xl mx-auto">

        {/* セクションラベル */}
        <div ref={labelRef} className="reveal text-center mb-4">
          <span className="text-xs tracking-[0.32em] font-medium uppercase" style={{ color: "#4a7c59" }}>
            Gallery
          </span>
        </div>

        <h2
          ref={titleRef}
          className="reveal font-mincho text-2xl sm:text-3xl font-medium text-center mb-4 leading-relaxed"
          style={{ color: "#1e2d1e" }}
        >
          農園の風景
        </h2>
        <p
          className="reveal text-center text-base mb-14"
          style={{ color: "#7a8a7a" }}
        >
          四季を通じて、梨とともに歩む毎日を。
        </p>

        {/* グリッド - デスクトップ */}
        <div
          ref={gridRef}
          className="reveal hidden sm:grid grid-cols-4 grid-rows-2 gap-3"
          style={{ height: "520px" }}
        >
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden group ${photo.span}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {/* ホバーオーバーレイ */}
              <div
                className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(to top, rgba(20,50,25,0.7) 0%, transparent 50%)" }}
              >
                <span className="text-white text-sm font-medium">{photo.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* グリッド - モバイル */}
        <div className="sm:hidden grid grid-cols-2 gap-3">
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`relative rounded-xl overflow-hidden aspect-square ${i === 0 ? "col-span-2" : ""}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div
                className="absolute bottom-0 left-0 right-0 px-3 py-2"
                style={{ background: "linear-gradient(to top, rgba(20,50,25,0.65), transparent)" }}
              >
                <span className="text-white text-xs font-medium">{photo.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram誘導 */}
        <div className="text-center mt-10">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:opacity-75"
            style={{ color: "#4a7c59" }}
          >
            <InstagramIcon />
            Instagramでもっと見る
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  );
}
