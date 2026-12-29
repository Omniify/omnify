"use client";
import { OmnifyLogo } from "@/components/ui/omnify-logo";
import { NavbarLinks } from "@/types/navgation-types";
import Link from "next/link";
import { useEffect, useState } from "react";

export const NavBar = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const NavLinks: NavbarLinks[] = [
    {
      name: "Connectors",
      href: "#connectors",
    },
    {
      name: "How it works",
      href: "#how-it-works",
    },
    {
      name: "Integrations",
      href: "#integrations",
    },
    {
      name: "Pricing",
      href: "#pricing",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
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
      className={`w-full    mx-auto fixed top-0 z-50  left-0  right-0 ${scrolled ? "bg-secondary/95 backdrop-blur-sm" : "  bg-transparent"}`}
    >
      <nav className="mx-auto   max-w-6xl w-full flex h-16 items-center justify-between px-2 sm:px-4">
        <Link href="/" className="text-[clamp(20px,4vw,27px)]">
          <OmnifyLogo />
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-8 lg:flex ">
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
            className="group hidden items-center gap-1 rounded-md px-1.5 py-1.5 font-sans text-[15px] font-medium text-neutral-700 transition-all duration-300 sm:flex hover:text-neutral-400"
          >
            <span>Login</span>
          </Link>

          {/* Get Started */}
          <Link
            href="/register"
            className="group relative inline-flex items-center overflow-hidden rounded-[8px]  border-[1.5px] border-green-700/70 hover:bg-primary/80 bg-primary px-2 py-1 font-sans text-[12px] font-medium text-white    transition-all duration-300  "
          >
            {/* Shine effect */}
            Find Your Flow
          </Link>
        </div>
      </nav>
    </header>
  );
};
