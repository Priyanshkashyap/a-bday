import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Something For You",
  description: "A little interactive story made just for you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}