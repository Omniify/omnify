import {
  ArrowUpRight
} from "lucide-react";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-white px-4 py-12 sm:px-6 lg:px-8">
      {/* CTA Section */}
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col gap-3 py-6 sm:py-8">
          <h3 className="font-sans text-[11px] font-semibold uppercase tracking-wide text-primary sm:text-xs">
            Get started today
          </h3>

          <div className="py-2">
            <h1 className="max-w-2xl text-left font-sans text-2xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Everything connected.{" "}
              <span className="text-primary">Nothing left behind.</span>
            </h1>
          </div>

          <div className="flex flex-col gap-5 py-2">
            <p className="max-w-md font-sans text-sm leading-6 text-neutral-600 sm:text-base">
              Join thousands of people who are already using Omnify to work
              smarter, stay organised and get more done.
            </p>

            <div>
              <Link
                href="/register"
                className="group inline-flex w-fit items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-primary/80"
              >
                <span>Create your account</span>
                {/* <MoveRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" /> */}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Main */}
      <div className="mx-auto my-12 w-full max-w-6xl border-t border-neutral-200 pt-10 sm:my-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-block text-2xl font-semibold tracking-[-0.03em] text-neutral-900"
            >
              Omni<span className="text-primary">fy</span>
            </Link>

            <p className="mt-2 max-w-xs font-sans text-xs leading-5 text-neutral-600">
              Connect Everything. Lose Nothing.
            </p>

            {/* Social Icons */}
            {/* <div className="mt-6 flex items-center gap-2">
              <Link
                href="#"
                aria-label="Twitter"
                className="flex size-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
              >
                <Twitter className="size-4" />
              </Link>

              <Link
                href="#"
                aria-label="GitHub"
                className="flex size-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
              >
                <Github className="size-4" />
              </Link>

              <Link
                href="#"
                aria-label="LinkedIn"
                className="flex size-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
              >
                <Facebook className="size-4" />
              </Link>

              <Link
                href="#"
                aria-label="Instagram"
                className="flex size-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
              >
                <Instagram className="size-4" />
              </Link>

              <Link
                href="#"
                aria-label="YouTube"
                className="flex size-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
              >
                <Youtube className="size-4" />
              </Link>
            </div>
          </div> */}
          </div>

          {/* Product */}
          <div>
            <h2 className="mb-4 text-sm font-semibold text-neutral-900">
              Product
            </h2>

            <div className="flex flex-col gap-2.5 text-sm text-neutral-600">
              <Link
                href="#"
                className="transition-colors hover:text-primary"
              >
                Features
              </Link>

              <Link
                href="#"
                className="transition-colors hover:text-primary"
              >
                Integration
              </Link>

              <Link
                href="#"
                className="transition-colors hover:text-primary"
              >
                Pricing
              </Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h2 className="mb-4 text-sm font-semibold text-neutral-900">
              Company
            </h2>

            <div className="flex flex-col gap-2.5 text-sm text-neutral-600">
              <Link
                href="#"
                className="transition-colors hover:text-primary"
              >
                About
              </Link>

              <Link
                href="#"
                className="transition-colors hover:text-primary"
              >
                Contact
              </Link>

              <Link
                href="#"
                className="transition-colors hover:text-primary"
              >
                Help
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h2 className="mb-4 text-sm font-semibold text-neutral-900">
              Legal
            </h2>

            <div className="flex flex-col gap-2.5 text-sm text-neutral-600">
              <Link
                href="#"
                className="transition-colors hover:text-primary"
              >
                Privacy
              </Link>

              <Link
                href="#"
                className="transition-colors hover:text-primary"
              >
                Terms
              </Link>

              <Link
                href="#"
                className="transition-colors hover:text-primary"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© Omnify 2026. All rights reserved.</p>

          <Link
            href="/"
            className="group flex w-fit items-center gap-1 transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;