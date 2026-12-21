import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Peakforge — Software für den Alltag",
  description:
    "Nützliche Apps und eigene Projekte. Unabhängig entwickelt von Peakforge.",
  metadataBase: new URL("https://peakforge.dev"),
  icons: {
    icon: [
      { url: "/images/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon-64.png", sizes: "64x64", type: "image/png" },
    ],
    apple: "/images/logo-icon-256.png",
  },
  openGraph: {
    title: "Peakforge — Software für den Alltag",
    description:
      "Nützliche Apps und eigene Projekte. Unabhängig entwickelt von Peakforge.",
    url: "https://peakforge.dev",
    siteName: "Peakforge",
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peakforge — Software für den Alltag",
    description:
      "Nützliche Apps und eigene Projekte. Unabhängig entwickelt von Peakforge.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
