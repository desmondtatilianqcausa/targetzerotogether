import "~/styles/globals.css";

import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: {
    default: "D3 - Target Zero Together",
    template: "%s | D3 - Target Zero Together",
  },
  description:
    "D3 - Target Zero Together",
  applicationName: "D3 - Target Zero Together",
  icons: [{ rel: "icon", url: "/Web Assets/FDOT Logo_K.png" }],
  openGraph: {
    title: "D3 - Target Zero Together",
    description: "D3 - Target Zero Together",
    images: [
      {
        url: "/springtime_tallahassee_og_image.jpg",
        alt: "D3 - Target Zero Together",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "D3 - Target Zero Together",
    description: "D3 - Target Zero Together",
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
          src="https://www.googletagmanager.com/gtag/js?id=G-CFLELW6V3R"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-CFLELW6V3R');
          `}
        </Script>
        {children}

      </body>
    </html>
  );
}
