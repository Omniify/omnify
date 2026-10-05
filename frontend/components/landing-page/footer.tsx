"use client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const Footer = () => {
  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="w-full bg-white px-4 py-12 sm:px-6 lg:px-8">
      {/* ================= CTA SECTION ================= */}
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
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white transition-all duration-500 "
              >
                <span className="relative z-10 font-sans transition-transform duration-300 group-hover:-translate-x-0.5">
                  Create your account
                </span>

              {/* Arrow */}
                <span className="relative z-10 flex size-5 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:bg-white group-hover:text-primary">
                  <ArrowRight size={14} />
                </span>

                {/* Shine effect */}
                <span className="absolute -left-20 top-0 h-full w-12 rotate-12 bg-white/20 blur-sm transition-all duration-700 group-hover:left-[120%]" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN FOOTER ================= */}
      <div className="mx-auto my-12 w-full max-w-6xl border-t border-neutral-200 pt-10 sm:my-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* ================= BRAND ================= */}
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

            {/* ================= SOCIAL ICONS ================= */}
          </div>

          {/* ================= PRODUCT ================= */}
          <div className="font-sans">
            <h2 className="mb-4 text-sm font-semibold text-neutral-900">
              Product
            </h2>

            <div className="flex flex-col gap-2.5 text-sm text-neutral-600">
              <Link
                href="#connectors"
                className="transition-colors duration-200 hover:text-primary"
              >
                Connectors{" "}
              </Link>

              <Link
                href="#integrations"
                className="transition-colors duration-200 hover:text-primary"
              >
                Integration
              </Link>

              <Link
                href="#"
                className="transition-colors duration-200 hover:text-primary"
              >
                Pricing
              </Link>
            </div>
          </div>

          {/* ================= COMPANY ================= */}
          <div className="font-sans">
            <h2 className="mb-4 text-sm font-semibold text-neutral-900">
              Company
            </h2>

            <div className="flex flex-col gap-2.5 text-sm text-neutral-600">
              <Link
                href="#"
                className="transition-colors duration-200 hover:text-primary"
              >
                About
              </Link>

              <Link
                href="#"
                className="transition-colors duration-200 hover:text-primary"
              >
                Contact
              </Link>

              <Link
                href="#"
                className="transition-colors duration-200 hover:text-primary"
              >
                Help
              </Link>
            </div>
          </div>

          {/* ================= LEGAL ================= */}
          <div className="font-sans">
            <h2 className="mb-4 text-sm font-semibold text-neutral-900">
              Legal
            </h2>

            <div className="flex flex-col gap-2.5 text-sm text-neutral-600">
              <Link
                href="#"
                className="transition-colors duration-200 hover:text-primary"
              >
                Privacy
              </Link>

              <Link
                href="#"
                className="transition-colors duration-200 hover:text-primary"
              >
                Terms
              </Link>

              <Link
                href="#"
                className="transition-colors duration-200 hover:text-primary"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="mt-10 flex flex-col font-sans gap-4 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{new Date().getFullYear()} © Omnify . All rights reserved.</p>

          <button
            onClick={scrollUp}
            className="group flex w-fit cursor-pointer font-sans items-center gap-1 transition-colors duration-200 hover:text-primary"
          >
            <span>Back to top</span>
            <ArrowRight size={14} className="-rotate-45" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
