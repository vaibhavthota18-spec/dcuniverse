import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DC Universe | Batman x Superman",
  description: "A cinematic interactive DC-inspired web experience."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
