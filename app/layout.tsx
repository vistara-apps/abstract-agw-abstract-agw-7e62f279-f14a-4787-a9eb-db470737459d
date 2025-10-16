import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Local Event Finder - Discover Hyper-Local Events",
  description: "Connect with unique, local events powered by Abstract blockchain. Discover niche happenings in your area.",
  keywords: ["events", "local", "blockchain", "Abstract", "community"],
  openGraph: {
    title: "Local Event Finder",
    description: "Discover hyper-local, niche events powered by Abstract",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
