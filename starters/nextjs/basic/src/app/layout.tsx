import type { Metadata } from "next";
import { Heebo, Assistant } from "next/font/google";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-heebo",
});

const assistant = Assistant({
  subsets: ["hebrew", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-assistant",
});

export const metadata: Metadata = {
  title: "אייר לייק שירותי מיזוג | טכנאי מיזוג מוסמך בירושלים והסביבה",
  description:
    "התקנות, תיקונים ואחזקת מערכות מיזוג אוויר, VRF ומולטי אינוורטר בירושלים והסביבה. שירות אמין ומקצועי מבית אייר לייק שירותי מיזוג.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} ${assistant.variable}`}>
      <body className="font-sans antialiased bg-white text-[#182026]">
        {children}
      </body>
    </html>
  );
}
