"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52543.06834!2d135.0534!3d35.6138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5ff8a36e3b2d77d7%3A0x86a90d0ef5e19b88!2z5Lqs6YO95oogS0RhbmdvIEN0eQ!5e0!3m2!1sja!2sjp!4v1680000000000!5m2!1sja!2sjp";

export default function AccessSection() {
  const labelRef = useScrollReveal<HTMLDivElement>(0);
  const titleRef = useScrollReveal<HTMLHeadingElement>(100);
  const infoRef = useScrollReveal<HTMLDivElement>(150);
  const mapRef = useScrollReveal<HTMLDivElement>(200);

  return (
    <section id="access" className="py-24 px-6" style={{ backgroundColor: "#ffffff" }}>
      <div className="max-w-4xl mx-auto">

        {/* セクションラベル */}
        <div ref={labelRef} className="reveal text-center mb-4">
          <span className="text-xs tracking-[0.32em] font-medium uppercase" style={{ color: "#4a7c59" }}>
            Access
          </span>
        </div>

        <h2
          ref={titleRef}
          className="reveal font-mincho text-2xl sm:text-3xl font-medium text-center mb-16 leading-relaxed"
          style={{ color: "#1e2d1e" }}
        >
          アクセス
        </h2>

        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-start">

          {/* アクセス情報 */}
          <div ref={infoRef} className="reveal space-y-7">
            {/* 住所 */}
            <AccessItem icon={<PinIcon />} label="住所">
              <p className="text-base" style={{ color: "#1e2d1e" }}>
                〒627-XXXX<br />
                京都府京丹後市○○町○○○番地
              </p>
              <a
                href="https://maps.google.com/?q=京都府京丹後市"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm mt-2 font-medium transition-opacity hover:opacity-70"
                style={{ color: "#4a7c59" }}
              >
                Googleマップで開く
                <ExternalIcon />
              </a>
            </AccessItem>

            {/* 営業時間 */}
            <AccessItem icon={<ClockIcon />} label="直売所 営業時間">
              <table className="text-sm w-full" style={{ color: "#4a5a4a" }}>
                <tbody>
                  <tr>
                    <td className="pr-4 py-0.5 font-medium" style={{ color: "#1e2d1e" }}>収穫期間中</td>
                    <td>午前9:00〜午後5:00</td>
                  </tr>
                  <tr>
                    <td className="pr-4 py-0.5 font-medium" style={{ color: "#1e2d1e" }}>休業日</td>
                    <td>天候・収穫状況により臨時休業あり</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs mt-2" style={{ color: "#7a8a7a" }}>
                ※事前にLINEでご確認いただくと確実です
              </p>
            </AccessItem>

            {/* 駐車場 */}
            <AccessItem icon={<CarIcon />} label="駐車場">
              <p className="text-base" style={{ color: "#1e2d1e" }}>
                無料駐車場あり（普通車 約10台）
              </p>
              <p className="text-sm mt-1" style={{ color: "#4a5a4a" }}>
                農園入口をお進みいただくと駐車スペースがございます。
              </p>
            </AccessItem>

            {/* 車でのアクセス */}
            <AccessItem icon={<RouteIcon />} label="お車でお越しの方">
              <p className="text-sm leading-relaxed" style={{ color: "#4a5a4a" }}>
                山陰近畿自動車道 終点「野田川大宮IC」より約○分。
                国道○○号線沿い、○○交差点を曲がり直進。
              </p>
            </AccessItem>
          </div>

          {/* Googleマップ */}
          <div ref={mapRef} className="reveal">
            <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #ddeadf" }}>
              <iframe
                src={MAP_EMBED_URL}
                width="100%"
                height="380"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="○○農園の地図"
              />
            </div>

            <a
              href="https://maps.google.com/?q=京都府京丹後市"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 mt-4 py-3.5 rounded-xl text-sm font-medium border-2 transition-all duration-200 hover:opacity-80"
              style={{
                borderColor: "#4a7c59",
                color: "#4a7c59",
              }}
            >
              <PinIcon />
              大きな地図で見る
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function AccessItem({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{ backgroundColor: "#eaf2ec" }}
      >
        {icon}
      </div>
      <div>
        <p className="text-xs font-medium tracking-wide mb-2" style={{ color: "#4a7c59" }}>
          {label}
        </p>
        {children}
      </div>
    </div>
  );
}

function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a7c59" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a7c59" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}

function CarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a7c59" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v9a2 2 0 0 1-2 2h-2"/>
      <circle cx="9" cy="17" r="2"/>
      <path d="M1 9h18"/>
    </svg>
  );
}

function RouteIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a7c59" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="19" r="3"/>
      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/>
      <circle cx="18" cy="5" r="3"/>
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}
