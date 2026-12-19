import type { Metadata } from "next";
import {IBM_Plex_Mono, IBM_Plex_Sans_Hebrew, Secular_One} from "next/font/google";
import "./globals.css";

const secular = Secular_One({
  variable: "--font-secular",
  weight: "400",
  subsets: ["hebrew", "latin"],
});

const plexSans = IBM_Plex_Sans_Hebrew({
  variable: "--font-plex-sans",
  weight: ["400", "500", "700"],
  subsets: ["hebrew", "latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: {
    default: "Kupa ֶ· קופה",
    template: "/s · Kupa",
  },
  description: "ניהול בית משותף : קניות,הוצאות וחלוקת חובות"
};

export default function RootLayout({ children }: { children: React.ReactNode}){
  return (
    <html 
    lang="he"
    dir="rtl"
    className={`${secular.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  )
}