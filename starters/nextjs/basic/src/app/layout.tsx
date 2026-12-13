import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="he" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;600;700&family=Heebo:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
