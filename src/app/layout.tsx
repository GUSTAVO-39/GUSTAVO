import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const sans = Bricolage_Grotesque({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const signatureG = localFont({
  src: "../fonts/Parisienne.woff2",
  variable: "--font-parisienne",
  display: "block",
});

const signature = localFont({
  src: "../fonts/PinyonScript.woff2",
  variable: "--font-pinyon",
  display: "block",
});

export const metadata: Metadata = {
  title: "Amjed Ashraf — Gustavo",
  description:
    "Cyber Security Engineer, Full-Stack Developer, and AI & Creative Technologist based in Mosul, Iraq.",
};

export const viewport: Viewport = {
  themeColor: "#081226",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${signatureG.variable} ${signature.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
