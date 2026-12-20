import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mavuno Farm - Fresh Vegetables from Nairobi",
  description: "Mavuno Farm sells fresh vegetables directly to households, schools and small buyers near Nairobi and Kiambu. Order your weekly harvest today!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
