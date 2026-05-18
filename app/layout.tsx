import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ADNEX — We Build Brands. You Grow Beyond.",
  description:
    "Cinematic branding systems for modern businesses. Strategy, design, content, growth, and immersive digital storytelling.",
  metadataBase: new URL("https://adnex.studio"),
  openGraph: {
    title: "ADNEX — We Build Brands. You Grow Beyond.",
    description:
      "Cinematic branding systems for modern businesses. Strategy, design, content, growth, and immersive digital storytelling.",
    images: ["/banner.png"],
    type: "website",
  },
  icons: { icon: "/logo.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-ink text-bone font-sans antialiased grain selection:bg-electric/30">
        <SmoothScroll />
        <Cursor />
        <ScrollProgress />
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
