import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { CookieBanner } from "@/components/layout/CookieBanner";

export const viewport: Viewport = {
  themeColor: "#FF330F",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://welcome.alike.page"),
  title:
    "Alike | The best store & link in bio tool for Creators, Designers and Businesses",
  description:
    "Alike is a powerful creator platform to help you build your online presence and earn your first dollar. Build a personalized bio site for your storefront, link in bio, portfolio, or blog. Sell digital products and keep 100% of profits.",
  icons: {
    icon: [
      { url: "/images/favicon.svg", type: "image/svg+xml" },
      { url: "/images/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/images/favicon-32.png",
  },
  openGraph: {
    type: "website",
    siteName: "Alike",
    title:
      "Alike | The best store & link in bio tool for Creators, Designers and Businesses",
    description:
      "Alike is a powerful creator platform to help you build your online presence and earn your first dollar. Build a personalized bio site for your storefront, link in bio, portfolio, or blog. Sell digital products and keep 100% of profits.",
    url: "https://welcome.alike.page/",
    images: [
      {
        url: "/images/og.png",
        width: 1800,
        height: 945,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Alike | The best store & link in bio tool for Creators, Designers and Businesses",
    description:
      "Alike is a powerful creator platform to help you build your online presence and earn your first dollar. Build a personalized bio site for your storefront, link in bio, portfolio, or blog. Sell digital products and keep 100% of profits.",
    images: ["/images/og.png"],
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
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Geist:wght@400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-foreground antialiased">
        <div className="min-h-dvh bg-background text-foreground">
          <Header />
          <main className="max-[999px]:pt-[0px]">{children}</main>
          <CookieBanner />
        </div>
      </body>
    </html>
  );
}
