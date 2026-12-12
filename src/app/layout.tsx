import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "SoCal Alliance Robotics",
  description:
    "Founded by competitors for competitors. Supporting robotics education, collaboration, and shared learning.",
  icons: { icon: "/images/logo.png" },
};

const RootLayout = ({ children }: Readonly<{ children: ReactNode }>) => (
  <html lang="en">
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;700&family=Tilt+Warp&family=Poppins:wght@300;400;500&display=swap"
        rel="stylesheet"
      />
    </head>
    <body>
      <Navigation />
      {children}
      <Footer />
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-65LTDNTZ16"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-65LTDNTZ16');
      `}</Script>
    </body>
  </html>
);

export default RootLayout;
