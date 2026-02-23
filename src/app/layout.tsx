import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const BASE_URL = "https://nir.dev"; // update after Vercel deploy

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default:  "Nir Beja | Full-Stack Developer & CS Student",
    template: "%s | Nir Beja",
  },
  description:
    "CS student and full-stack developer building elegant software — " +
    "Next.js, TypeScript, Python, AI/ML. Open to internships and junior roles.",
  keywords: [
    "Nir Beja",
    "full-stack developer",
    "CS student",
    "software engineer",
    "Next.js",
    "TypeScript",
    "React",
    "Python",
    "AI",
    "portfolio",
    "Israel",
  ],
  authors:  [{ name: "Nir Beja", url: BASE_URL }],
  creator:  "Nir Beja",

  openGraph: {
    type:        "website",
    locale:      "en_US",
    url:         BASE_URL,
    siteName:    "Nir Beja — Portfolio",
    title:       "Nir Beja | Full-Stack Developer & CS Student",
    description:
      "CS student and full-stack developer building elegant software — " +
      "Next.js, TypeScript, Python, AI/ML.",
  },

  twitter: {
    card:        "summary_large_image",
    title:       "Nir Beja | Full-Stack Developer & CS Student",
    description:
      "CS student and full-stack developer building elegant software — " +
      "Next.js, TypeScript, Python, AI/ML.",
    creator:     "@yourtwitter", // update if you have one
  },

  robots: {
    index:  true,
    follow: true,
    googleBot: {
      index:               true,
      follow:              true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet":       -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
