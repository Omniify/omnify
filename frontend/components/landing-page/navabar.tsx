"use client";
import { NavbarLinks } from "@/types/navgation-types";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export const NavBar = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const NavLinks: NavbarLinks[] = [
    {
      name: "How it works",
      href: "#how-it-works",
    },
    {
      name: "Integrations",
      href: "#integrations",
    },
    {
      name: "Features",
      href: "#features",
    },
    {
      name: "Pricing",
      href: "#pricing",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        console.log("Height", scrolled);
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`w-full    mx-auto fixed top-0 z-50  left-0  right-0 ${scrolled ? "bg-secondary  blux-xs" : "  bg-transparent"}`}
    >
      <nav className="mx-auto   max-w-6xl w-full flex h-16 items-center justify-between px-2 sm:px-4">
        {/* Logo */}
        <Link
          href="/"
          className="group flex w-fit gap-1 items-center "
          aria-label="Omnify"
        >
          {/* Logo mark */}
          {/* <div className="relative flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-md ">
            <Image
              src="/images/logo.png"
              alt="Omnify"
              fill
              priority
              className="object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </div> */}

          {/* Wordmark */}
          <h1 className="text-[30px] text-neutral-900 font-semibold tracking-[-0.03em] ">
            Omin
            <span className="text-primary">fy</span>
          </h1>
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-10  md:flex ">
          {NavLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[14px] text-neutral-700 font-medium   font-sans  transition-colors hover:text-neutral-400"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}

        <div className="flex items-center gap-4 sm:gap-5">

        {/* Login */}

        <Link
           href="/login"
           className="group hidden items-center gap-1 rounded-md px-1.5 py-1.5 font-sans text-[15px] font-medium text-neutral-700 transition-all duration-300 sm:flex hover:text-primary"
        >
           <span>Login</span>

           <i className="ri-arrow-right-line text-sm opacity-0 -translate-x-1 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
        </Link>

        {/* Get Started */}

        <Link
           href="/register"
           className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-primary/70 bg-primary px-2.5 py-2 font-sans text-[13px] font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.15)]"
        >

        {/* Hover background */}
          <span className="absolute inset-0 origin-left scale-x-0 bg-black/15 transition-transform duration-300 ease-out group-hover:scale-x-100" />

        {/* Text */}
          <span className="relative z-10">Get started</span>

        {/* Arrow */}
          <span className="relative z-10 flex size-5 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:bg-white group-hover:text-primary">
          <i className="ri-arrow-right-line text-xs transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>

        {/* Shine */}
          <span className="absolute -left-10 top-0 h-full w-8 rotate-12 bg-white/30 blur-sm transition-all duration-700 group-hover:left-[120%]" />
        </Link>
       </div>
      </nav>
    </header>
  );
};
