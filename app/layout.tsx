import type { Metadata } from "next";
import { Bitter, Plus_Jakarta_Sans, Roboto_Mono } from "next/font/google";
import "./globals.css";

const bitter = Bitter({
  variable: "--font-serif",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prime & Polish — Aesthetic Upgrades for Service Droids",
  description:
    "Custom paint jobs, chrome plating, voice module upgrades, and body restoration for industrial robots. Transform your fleet.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bitter.variable} ${plusJakartaSans.variable} ${robotoMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
