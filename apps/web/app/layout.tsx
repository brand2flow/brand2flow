import type { Metadata } from "next";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/inter/wght.css";
import "./globals.css";

const origin = process.env.SITE_URL || "http://localhost:4001";
const title = "Brand2Flow | Connect. Automate. Grow.";
const description =
  "Explore a connected social media workspace for planning, creation, publishing and analytics. Join the Brand2Flow launch waitlist.";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/social-card"] },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/social-card"],
  },
};
export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
