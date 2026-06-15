export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "#1e2d1e", color: "rgba(255,255,255,0.7)" }}>
      <div className="max-w-4xl mx-auto px-6 py-16">

        {/* ロゴ + キャッチ */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: "#2d5a3d" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"
                  fill="#6fa080" />
              </svg>
            </div>
            <span className="font-mincho text-lg font-medium text-white">○○農園</span>
          </div>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
            京都府京丹後市 ｜ 家族で育てた旬の梨
          </p>
        </div>

        {/* リンク */}
        <nav className="flex flex-wrap justify-center gap-6 mb-10">
          {[
            { href: "#about", label: "農園について" },
            { href: "#nashi", label: "梨について" },
            { href: "#commitment", label: "こだわり" },
            { href: "#gallery", label: "ギャラリー" },
            { href: "#info", label: "ご案内" },
            { href: "#access", label: "アクセス" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm transition-colors hover:text-white"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* SNS + LINE */}
        <div className="flex justify-center gap-4 mb-12">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:opacity-80"
            style={{ backgroundColor: "#2d5a3d" }}
            aria-label="Instagramを開く"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
          </a>
          <a
            href="https://line.me/R/ti/p/@your-line-id"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:opacity-80"
            style={{ backgroundColor: "#06C755" }}
            aria-label="LINEを開く"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.105.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.629 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
            </svg>
          </a>
        </div>

        {/* 区切り */}
        <div className="h-px mb-8" style={{ backgroundColor: "rgba(255,255,255,0.1)" }} />

        {/* コピーライト */}
        <p className="text-center text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
          © {currentYear} ○○農園. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
