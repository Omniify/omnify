
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, Search, X, LayoutDashboard, MessageSquare } from "lucide-react";

const searchablePages = [
  {
    name: "Messages",
    description: "View your messages",
    href: "/onboarding/messages",
    icon: MessageSquare,
    keywords: "chat inbox conversations",
  },
  {
    name: "Gmail",
    description: "View your email",
    href: "/onboarding/gmail",
    icon: MessageSquare,
    keywords: "chat inbox conversations",
  },
  {
    name: "Setting",
    description: "setting",
    href: "/onboarding/setting",
    icon: MessageSquare,
    keywords: "chat inbox conversations",
  },
  {
    name: "App",
    description: "View your apps",
    href: "/onboarding/apps",
    icon: MessageSquare,
    keywords: "chat inbox conversations",
  },
  {
    name: "Calender",
    description: "View your calender",
    href: "/onboarding/calender",
    icon: MessageSquare,
    keywords: "chat inbox conversations",
  },
  {
    name: "Note",
    description: "View your notes",
    href: "/onboarding/notes",
    icon: MessageSquare,
    keywords: "chat inbox conversations",
  },
];

export function DashboardHeader() {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);

  const query = search.trim().toLowerCase();

  const results = query
    ? searchablePages.filter((page) =>
        `${page.name} ${page.description} ${page.keywords}`
          .toLowerCase()
          .includes(query)
      )
    : [];

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function openResult(href: string) {
    setIsOpen(false);
    setSearch("");
    router.push(href);
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "Escape") {
      setIsOpen(false);
      setSearch("");
      return;
    }

    if (!results.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) => (index + 1) % results.length);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex(
        (index) => (index - 1 + results.length) % results.length
      );
    }

    if (event.key === "Enter") {
      event.preventDefault();
      openResult(results[activeIndex]?.href ?? results[0].href);
    }
  }

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-3 border-b-2 border-slate-100 bg-white px-4 md:px-4">
      <SidebarTrigger className="md:hidden" />

      {/* Functional Search */}
      <div ref={searchRef} className="relative w-full max-w-sm">
        <Search className="absolute left-3 top-1/2 z-10 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setActiveIndex(0);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search apps, files, or anything..."
          aria-label="Search dashboard pages"
          aria-expanded={isOpen && Boolean(query)}
          className="h-8 rounded-2xl border border-slate-200 bg-slate-100 pl-9 pr-8 font-sans text-[10px] text-muted-foreground shadow-none placeholder:font-sans focus-visible:ring-0"
        />

        {search && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setIsOpen(false);
            }}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-slate-200"
          >
            <X className="size-3.5" />
          </button>
        )}

        {isOpen && query && (
          <div className="absolute left-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
            {results.length > 0 ? (
              <>
                <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Search results
                </p>

                {results.map((page, index) => {
                  const Icon = page.icon;

                  return (
                    <Link
                      key={page.href}
                      href={page.href}
                      onClick={() => {
                        setSearch("");
                        setIsOpen(false);
                      }}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition ${
                        activeIndex === index
                          ? "bg-primary/10 text-primary"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                        <Icon className="size-4" />
                      </span>

                      <span className="min-w-0">
                        <span className="block text-xs font-semibold">
                          {page.name}
                        </span>
                        <span className="block truncate text-[10px] text-slate-500">
                          {page.description}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </>
            ) : (
              <div className="px-3 py-6 text-center">
                <Search className="mx-auto mb-2 size-5 text-slate-400" />
                <p className="text-xs font-medium text-slate-700">
                  No results found
                </p>
                <p className="mt-1 text-[10px] text-slate-500">
                  Try searching for Dashboard or Messages.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Notifications and Profile */}
      <div className="ml-auto flex items-center gap-4">
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-full p-2 hover:bg-secondary"
        >
          <Bell className="size-5" />
          <span className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] text-white">
            9
          </span>
        </button>

        <button
          type="button"
          className="flex items-center gap-2 px-1.5 py-0.5"
        >
          <span className="flex size-6.5 items-center justify-center rounded-full bg-primary font-sans text-[12px] font-medium text-primary-foreground">
            U
          </span>

          <span className="hidden text-left leading-tight sm:block">
            <span className="block font-sans text-[14px] font-medium">
              User
            </span>
            <span className="block font-sans text-[12px] text-neutral-600">
              user123@example.com
            </span>
          </span>
        </button>
      </div>
    </header>
  );
}
