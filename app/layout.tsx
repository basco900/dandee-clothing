import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Manrope } from "next/font/google";
import "./globals.css";
import "./homepage.css";
import { StorefrontShell } from "./components/storefront-shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-fashion-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#e9e5dc",
  colorScheme: "light",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3006"),
  applicationName: "DanDee Clothing",
  openGraph: {
    type: "website",
    siteName: "DanDee Clothing",
    title: "DanDee Clothing",
    description: "An independent point of view. Considered style for him and for her.",
  },
  twitter: { card: "summary_large_image" },
  title: "DanDee Clothing — Less ordinary. More you.",
  description:
    "An independent point of view. Discover DanDee Clothing: considered style, bold silhouettes, and uncompromising character.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${manrope.variable} ${cormorant.variable}`}
    >
      <body>
        <StorefrontShell>{children}</StorefrontShell>
      </body>
    </html>
  );
}
