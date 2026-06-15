import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "○○農園 | 京丹後の梨農園 – 家族で育てた旬の梨をお届け",
  description:
    "京都府京丹後市で長年にわたり梨を栽培する家族農園です。5.4haの農地で年間約23,000kgの梨を育てています。直売・発送対応。LINE登録で販売開始情報をいち早くお届けします。",
  keywords: ["梨", "京丹後", "農園", "直売", "京都", "なし", "産直", "梨農家"],
  openGraph: {
    title: "○○農園 | 京丹後の梨農園",
    description: "家族で大切に育てた京丹後の旬の梨をお届けします。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
