import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Homes Operations",
  description:
    "Secure operations console for Homes listings and viewing requests.",
  icons: {
    icon: [{ url: "/brand/homes-favicon-light.svg?v=2", type: "image/svg+xml", media: "(prefers-color-scheme: light)" }, { url: "/brand/homes-favicon-dark.svg?v=2", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" }],
    apple: "/brand/homes-apple-touch-180.png?v=2",
  },
};

export const viewport: Viewport = {
  themeColor: "#123D32",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script
          id="homes-theme"
          strategy="beforeInteractive"
        >{`try{var t=localStorage.getItem('homes-admin-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch{}`}</Script>
        {children}
      </body>
    </html>
  );
}
