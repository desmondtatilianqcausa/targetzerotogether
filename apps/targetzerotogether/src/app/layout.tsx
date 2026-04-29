import "~/styles/globals.css";

import { type Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: {
    default: "Target Zero Together",
    template: "%s | Target Zero Together",
  },
  description:
    "Target Zero Together",
  applicationName: "Target Zero Together",
  icons: [{ rel: "icon", url: "/Web Assets/FDOT Logo_K.png" }],
  openGraph: {
    title: "Target Zero Together",
    description: "Target Zero Together",
    images: [
      {
        url: "/springtime_tallahassee_og_image.jpg",
        alt: "Springtime Tallahassee",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Target Zero Together",
    description: "Target Zero Together",
    images: ["/springtime_tallahassee_og_image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MP4Z2ZT2MM"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MP4Z2ZT2MM');
          `}
        </Script>
        {children}

      </body>
    </html>
  );
}
