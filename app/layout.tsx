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
  metadataBase: new URL("https://www.hassan-raza.live"),
  applicationName: "Hassan Raza Portfolio",
  title: {
    default: "Hassan Raza - Senior Node.js Developer & Software Architect",
    template: "%s | Hassan Raza",
  },
  description:
    "Senior Node.js developer and software architect building scalable backend systems, REST APIs, NestJS applications, database optimizations, and AI workflow integrations.",
  alternates: {
    canonical: "/",
  },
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
    "REST API Developer",
    "AI Integration Developer",
    "MongoDB Developer",
    "PostgreSQL Developer",
    "NestJS Developer",
    "Backend Consultant",
  ],
  authors: [{ name: "Hassan Raza" }],
  creator: "Hassan Raza",
  publisher: "Hassan Raza",
  category: "Technology",
  openGraph: {
    title: "Hassan Raza - Senior Node.js Developer & Software Architect",
    description:
      "Backend engineering portfolio covering Node.js, NestJS, REST APIs, MongoDB, PostgreSQL, AWS, and AI workflow integrations.",
    url: "/",
    siteName: "Hassan Raza",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Hassan Raza - Senior Node.js Developer and Software Architect",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hassan Raza - Senior Node.js Developer & Software Architect",
    description:
      "Backend engineering portfolio covering Node.js, NestJS, REST APIs, MongoDB, PostgreSQL, AWS, and AI workflow integrations.",
    images: ["/twitter-image"],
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
