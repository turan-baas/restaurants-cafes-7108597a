import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import PinriseBanner from '@/components/PinriseBanner';

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Libertea Coffee & Food | Yenimahalle, Ankara",
  description:
    "Ankara Yenimahalle'nin en keyifli kafesi. Özel kahve çeşitleri, taze yiyecekler ve sıcak bir atmosfer. Emniyet Mahallesi, Silahtar Caddesi.",
  keywords:
    "kahve, kafe, ankara, yenimahalle, emniyet, kahvaltı, brunch, libertea",
  openGraph: {
    title: "Libertea Coffee & Food",
    description:
      "Ankara Yenimahalle'nin en keyifli kafesi. Özel kahve çeşitleri ve taze yiyecekler.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}        <PinriseBanner />
              
{/* Pinrise Sales Banner */}
<script src="https://portal.pinrise.io/api/portal/banner.js?id=7108597a-b4ed-4a34-97a2-be9da19198de" defer></script>
      </body>
    </html>
  );
}
