import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SKEM Motors - Luxury Vehicle Sales",
  description: "Sylivia Kimani Exclusive Motors - Premium Vehicle Sales Terminal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
