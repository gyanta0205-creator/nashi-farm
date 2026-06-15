"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";

export default function AboutSection() {
  const labelRef = useScrollReveal<HTMLDivElement>(0);
  const titleRef = useScrollReveal<HTMLHeadingElement>(100);
  const photoRef = useScrollReveal<HTMLDivElement>(200);
  const textRef = useScrollReveal<HTMLDivElement>(300);

  return (
    <section id="about" className="py-24 px-6" style={{ backgroundColor: "#faf8f5" }}>
      <div className="max-w-4xl mx-auto">

        {/* セクションラベル */}
        <div ref={labelRef} className="reveal text-center mb-4">
          <span
            className="text-xs tracking-[0.32em] font-medium uppercase"
            style={{ color: "#4a7c59" }}
          >
            About Us
          </span>
        </div>

        <h2
          ref={titleRef}
          className="reveal font-mincho text-2xl sm:text-3xl font-medium text-center mb-16 leading-relaxed"
          style={{ color: "#1e2d1e" }}
        >
          農園について
        </h2>

        {/* 写真 + テキスト */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">

          {/* 写真エリア */}
          <div ref={photoRef} className="reveal">
            <div
              className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4"
              style={{ backgroundColor: "#d4e6d8" }}
            >
              <img
                src="https://placehold.jp/800x600.png?text=お父さんとおばあちゃんの写真"
                alt="○○農園を営むお父さんとおばあちゃん"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* 農園データ */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              {[
                { label: "農地面積", value: "5.4ha" },
                { label: "年間生産量", value: "約23,000kg" },
                { label: "所在地", value: "京丹後市" },
                { label: "経営形態", value: "家族農園" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl px-4 py-3 text-center"
                  style={{ backgroundColor: "#eaf2ec" }}
                >
                  <p className="text-xs mb-1" style={{ color: "#4a7c59" }}>
                    {item.label}
                  </p>
                  <p className="font-mincho font-medium text-base" style={{ color: "#1e2d1e" }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* テキストエリア */}
          <div ref={textRef} className="reveal space-y-8">
            <div>
              <h3
                className="font-mincho text-xl font-medium mb-4 leading-relaxed"
                style={{ color: "#1e2d1e" }}
              >
                京丹後の地で、
                <br />
                ひとつひとつ丁寧に育てています
              </h3>
              <p className="text-base leading-[1.95]" style={{ color: "#4a5a4a" }}>
                私たちの農園は、京都府京丹後市の自然豊かな土地で梨の栽培を続けています。お父さんとおばあちゃんを中心に、家族全員で力を合わせて農園を守ってきました。
              </p>
            </div>

            <div
              className="pl-5 py-1"
              style={{ borderLeft: "3px solid #6fa080" }}
            >
              <p className="text-base leading-[1.95] italic font-mincho" style={{ color: "#2d5a3d" }}>
                「梨づくりは一年中休みがない。でも、お客さんが『おいしかった』と言ってくださるのが一番の喜びです。それだけで、また頑張れる」
              </p>
              <p className="text-sm mt-2" style={{ color: "#7a8a7a" }}>— ○○農園 代表</p>
            </div>

            <div>
              <h4 className="font-medium text-base mb-3" style={{ color: "#1e2d1e" }}>
                地域とともに歩んできた農園
              </h4>
              <p className="text-base leading-[1.95]" style={{ color: "#4a5a4a" }}>
                長年にわたり地域のお客様に支えられながら、ここ京丹後で梨を届けてきました。農業の大変さも、恵みの喜びも、すべて家族で分かち合いながら今日も畑に立っています。
              </p>
            </div>

            <div>
              <h4 className="font-medium text-base mb-3" style={{ color: "#1e2d1e" }}>
                なぜ梨づくりを続けるのか
              </h4>
              <p className="text-base leading-[1.95]" style={{ color: "#4a5a4a" }}>
                「この土地で育った梨を食べてもらいたい」というシンプルな想いが、私たちの原動力です。機械に頼らない手仕事のなかに、京丹後の自然とともに生きる誇りがあります。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
