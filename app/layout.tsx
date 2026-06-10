import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Hassan Raza — Senior Node.js Developer & Software Architect",
  description:
    "I build scalable backend architectures, optimize high-traffic databases, and integrate AI workflows for enterprise applications. Currently leading backend development at TapTap Technologies.",
  keywords: [
    "Hassan Raza",
    "Node.js Developer",
    "Software Architect",
    "Backend Engineer",
    "NestJS",
    "PostgreSQL",
    "MongoDB",
    "AWS",
    "TypeScript",
  ],
  authors: [{ name: "Hassan Raza" }],
  openGraph: {
    title: "Hassan Raza — Senior Node.js Developer & Software Architect",
    description:
      "Scalable backend architectures, high-traffic database optimization, and AI workflow integration.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hassan Raza — Senior Node.js Developer & Software Architect",
    description:
      "Scalable backend architectures, high-traffic database optimization, and AI workflow integration.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-[#0A0A0A] text-[#e5e2e1]">
        {children}
      </body>
    </html>
  );
}
