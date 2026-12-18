import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Osbert Agyemang Jr. | Software Developer & AI Engineer",
  description:
    "Portfolio of Osbert Agyemang Jr. — software developer, digital solutions specialist, and AI engineering enthusiast building practical technology solutions.",
  applicationName: "OsbertX Portfolio",
  openGraph: {
    title: "Osbert Agyemang Jr. | Software Developer",
    description:
      "Building software, practical digital solutions, and intelligent systems.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#080b14",
  width: "device-width",
  initialScale: 1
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
