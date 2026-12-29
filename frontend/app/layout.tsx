import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://omnify-ashen.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Omnify | Connect everything in one place",
    template: "%s | Omnify",
  },
  description:
    "Omnify brings your tools, apps, and data together in one place, so you can manage everything from a single dashboard.",
  applicationName: "Omnify",
  keywords: [
    "Omnify",
    "integrations",
    "dashboard",
    "workflow automation",
    "connect apps",
  ],
  authors: [{ name: "Omnify" }],
  creator: "Omnify",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Omnify",
    title: "Omnify | Connect everything in one place",
    description: "Bring your tools, apps, and data together in one dashboard.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Omnify" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Omnify | Connect everything in one place",
    description: "Bring your tools, apps, and data together in one dashboard.",
    images: ["/og.png"],
  },
  icons: {
    icon: { url: "/images/omnify.svg", type: "image/svg+xml", sizes: "any" },
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("antialiased", fontVariables)}>
        <main className="min-h-screen bg-background">
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster position="top-right" richColors />
        </main>
      </body>
    </html>
  );
}
