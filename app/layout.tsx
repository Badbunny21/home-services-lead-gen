import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const siteName = "LA Emergency Home Services";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: `${siteName} | 24/7 Plumbing, Electrical & HVAC`,
    template: `%s | ${siteName}`,
  },
  description:
    "24/7 emergency plumbing, electrical, and HVAC in Los Angeles. Licensed technicians. Call for fast dispatch.",
  openGraph: {
    title: siteName,
    description:
      "Emergency home services in LA—plumbing, electrical, and HVAC. Call now.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
