import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navigation/Navbar";

export const metadata: Metadata = {
  title: "Virtual Museum — พิพิธภัณฑ์วัดกลางศรีเชียงใหม่",
  description:
    "สำรวจโบราณวัตถุและวัฒนธรรมชุมชนบ้านท่าวัด จังหวัดสกลนคร ผ่านโมเดล 3D เสมือนจริง",
  openGraph: {
    title: "Virtual Museum — พิพิธภัณฑ์วัดกลางศรีเชียงใหม่",
    description:
      "สัมผัสกลิ่นอายอารยธรรม ผ่านเรื่องราวความเชื่อและวิถีชีวิตที่ตกทอดมานับร้อยปี",
    type: "website",
  },
};

import IntroOverlay from "@/components/ui/IntroOverlay";
import { LanguageProvider } from "@/components/providers/LanguageProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link href="https://fonts.googleapis.com/css2?family=Sarabun:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <LanguageProvider>
          <IntroOverlay />
          <Navbar />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}