"use client";
import type { Metadata } from "next";
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | Omnify",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <h1 className="text-8xl font-bold tracking-tight text-primary">404</h1>

      <h2 className="mt-4 text-2xl font-semibold">Page Not Found</h2>

      <p className="mt-2 max-w-sm text-muted-foreground">
        Sorry, the page you are looking for doesn&apos;t exist or has been
        moved.
      </p>

      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-primary-foreground transition-opacity hover:opacity-90"
      >
        <Home size={18} />
        Back to Home
      </Link>

      <button
        // onClick={() => window.history.back()}
        className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={16} />
        Go Back
      </button>
    </main>
  );
}
