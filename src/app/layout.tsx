import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Open Data Analysis Platform",
  description:
    "Explore global economic data through an open-source platform powered by Drupal 12 and World Bank indicators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
