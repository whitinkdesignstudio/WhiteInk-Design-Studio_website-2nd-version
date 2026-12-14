import type { Metadata } from "next";
import "./globals.css";
import { SITE_META } from "@/data/home";
import ScrollToTop from "@/components/ScrollToTop";
import { withBasePath } from "@/lib/base-path";

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
  icons: {
    icon: withBasePath("/assets/white-ink-logo.webp"),
  },
  openGraph: {
    title: SITE_META.title,
    description: SITE_META.description,
    type: "website",
    locale: "en_IN",
    siteName: "White Ink Design Studio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&family=Cinzel:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#fbfaf6] text-[#181410] antialiased">
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
