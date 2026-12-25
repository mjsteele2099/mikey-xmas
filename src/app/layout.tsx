import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Merry Christmas! Your Custom Golf Bag Reveal",
  description:
    "Your real gift didn't fit in the box. Explore your custom golf bag options and lock in your exact setup.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Custom Bag Reveal",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0F382A",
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
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-snow text-[#10201A] antialiased selection:bg-gold/30 selection:text-pine">
        {children}
      </body>
    </html>
  );
}
