import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AstInnov | Applied Sciences & Technological Innovations",
    template: "%s | AstInnov",
  },
  description: site.description,
  icons: {
    icon: "/assets/favicon.svg",
    apple: "/assets/logo-180.png",
  },
  openGraph: {
    title: "AstInnov | Applied Sciences & Technological Innovations",
    description: site.description,
    url: site.url,
    siteName: "AstInnov",
    images: ["/assets/og-image.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${instrument.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-midnight text-white">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
