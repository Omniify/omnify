import { NavbarLinks } from "@/types/navgation-types";
import Image from "next/image";
import Link from "next/link";

export const NavBar = () => {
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

  return (
    <header className="w-full  max-w-6xl mx-auto">
      <nav className="mx-auto  flex h-16 items-center justify-between px-2 sm:px-4">
        {/* Logo */}
        <Link
          href="/"
          className="group flex w-fit gap-1 items-center "
          aria-label="Omnify"
        >
          {/* Logo mark */}
          {/* <div className="relative  flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-md ">
            <Image
              src="/images/logo.png"
              alt="Omnify"
              fill
              priority
              className="object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </div> */}

          {/* Wordmark */}
          <h1 className="text-[20px] text-neutral-900 font-bold font-sans tracking-[-0.03em] ">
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
        <div className="flex items-center gap-5 ">
          <Link
            href="/login"
            className=" rounded-md  sm:block hidden px-2.5 py-1 text-[14px] font-medium  shadow-primary/50 
            font-sans  text-neutral-700   hover:text-neutral-500
             hover:opacity-90 transition-all duration-300"
          >
            Login
          </Link>
          <Link
            href="/register"
            className=" rounded-md border-[1.5px] border-primary/70  px-2.5 py-1 text-[12px] font-medium  shadow-primary/50 hover:text-neutral-100
            font-sans bg-primary/90 text-secondary  
             hover:opacity-90 transition-all duration-300"
          >
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
};
