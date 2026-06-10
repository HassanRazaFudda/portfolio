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
  title: "Hassan Raza — Senior Backend Engineer & AI Integrator",
  description:
    "I help growing startups build reliable architectures, integrate AI workflows, and scale systems seamlessly. Specializing in Node.js, Next.js, PostgreSQL, and AWS.",
  keywords: [
    "Hassan Raza",
    "Backend Engineer",
    "AI Integration",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "MongoDB",
    "AWS",
    "Freelance Developer",
    "Pakistan",
  ],
  authors: [{ name: "Hassan Raza" }],
  openGraph: {
    title: "Hassan Raza — Senior Backend Engineer & AI Integrator",
    description:
      "Helping startups build reliable architectures, integrate AI workflows, and scale systems seamlessly.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hassan Raza — Senior Backend Engineer & AI Integrator",
    description:
      "Helping startups build reliable architectures, integrate AI workflows, and scale systems seamlessly.",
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
