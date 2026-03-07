import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";
import { FloatingCTA } from "@/components/floating-cta";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CDN Engineering | Structural Engineering | Boca Raton, FL",
  description:
    "Full-service structural and architectural design for production builders and custom homes. PE-led. Permit-ready. Boca Raton, FL.",
  keywords: [
    "structural engineering",
    "Boca Raton",
    "South Florida",
    "PE",
    "production builder",
    "custom residential",
    "permit-ready",
    "architectural design",
  ],
  authors: [{ name: "CDN Engineering, Inc." }],
  openGraph: {
    title: "CDN Engineering | From Concept to Permit",
    description:
      "Full-service structural and architectural design for production builders and custom homes. PE-led. Permit-ready.",
    url: "https://cdnengineering.com",
    siteName: "CDN Engineering",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CDN Engineering | Structural Engineering | Boca Raton, FL",
    description:
      "Full-service structural and architectural design for production builders and custom homes.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://cdnengineering.com" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-toast focus:rounded-radius-md focus:bg-blue-500 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main-content">{children}</main>
        <FloatingCTA />
      </body>
    </html>
  );
}
