import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SupplySetu | Bangladesh Wholesale Marketplace",
  description: "Discover wholesale products and request quotations through SupplySetu.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
