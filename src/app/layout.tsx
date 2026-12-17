import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { MuseumHeader } from "@/components/MuseumHeader";
import { MuseumFooter } from "@/components/MuseumFooter";
import { WebVitalsReporter } from "@/components/WebVitalsReporter";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://museumoflostinternet.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Museum of Lost Internet",
    template: "%s — The Museum of Lost Internet",
  },
  description:
    "An interactive digital museum dedicated to preserving, exploring, and documenting the forgotten history of the internet. Nothing on the internet should be forgotten.",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "The Museum of Lost Internet",
    title: "The Museum of Lost Internet",
    description:
      "Preserving extinct websites, forgotten online communities, early web artifacts, and verified Wayback Machine provenance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Museum of Lost Internet",
    description:
      "An interactive digital museum preserving the forgotten history of the internet.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans-ui min-h-screen flex flex-col bg-[#F7F5F0] text-[#16181A] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#16181A] focus:text-[#F7F5F0] focus:rounded-md focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <MuseumHeader />
        <WebVitalsReporter />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <MuseumFooter />
      </body>
    </html>
  );
}
