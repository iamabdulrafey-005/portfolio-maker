import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Abdul Rafay — BSCS Student & Full-Stack Systems Developer",
  description:
    "Interactive multi-page portfolio & CS Arcade of Abdul Rafay — 5th-semester BS Computer Science student at Qarshi University, Lahore. Open to 2027 international research programs and SWE internships.",
  keywords: [
    "Abdul Rafay",
    "Qarshi University",
    "BSCS",
    "Full-Stack Systems Developer",
    "SurgeTicket",
    "High Concurrency",
    "CS Portfolio",
  ],
  authors: [{ name: "Abdul Rafay", url: "https://github.com/iamabdulrafey-005" }],
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#05060a] text-[#F8FAFC] antialiased selection:bg-indigo-500/35">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
