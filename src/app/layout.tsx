import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["600", "700", "800"],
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
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Abdul Rafay — BSCS Student & Full-Stack Software Engineer",
  description:
    "Academic and software engineering portfolio of Abdul Rafay — 5th-semester BS Computer Science student at Qarshi University, Lahore. Open to 2027 international research placements and SWE internships.",
  keywords: [
    "Abdul Rafay",
    "Computer Science Portfolio",
    "Qarshi University",
    "BSCS",
    "Software Engineering",
    "Next.js",
    "High Concurrency",
    "SurgeTicket",
    "Undergraduate Research",
  ],
  authors: [{ name: "Abdul Rafay", url: "https://github.com/iamabdulrafey-005" }],
  openGraph: {
    title: "Abdul Rafay — Academic & Software Engineering Portfolio",
    description:
      "5th-semester BSCS student architecting high-concurrency backends, full-stack web platforms, and core CS systems.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#06070a",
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
      className={`${syne.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#06070a] text-[#F8FAFC] antialiased selection:bg-indigo-500/30">
        {children}
      </body>
    </html>
  );
}
