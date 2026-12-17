"use client";
import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Bell,
  ChevronDown,
  Menu,
  Search,
  LogOut,
  Settings,
  User,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { isExternal, messages, searchApps } from "@/lib/workspace";
import { Destination, Identity, useWorkspace } from "@/components/workspace";
import { AppSidebar } from "./app-sidebar";

export function DashboardHeader() {
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState<"search" | "account" | "unread">();
  const [index, setIndex] = useState(0);
  const results = searchApps(query);
  const { signOut, chats } = useWorkspace();
  const unread = chats.filter((c) => c.unread);
  const router = useRouter();
  const box = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  function close() {
    setMenu(undefined);
    setQuery("");
    setIndex(0);
  }
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!box.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  return (
    <header
      ref={box}
      className="ws-top"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <button
        className="ws-mobile"
        aria-label="Open navigation"
        onClick={() => {
          close();
          dialog.current?.showModal();
        }}
      >
        <Menu size={22} />
      </button>
      <dialog
        className="ws-drawer"
        ref={dialog}
        aria-label="Navigation"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <AppSidebar close={() => dialog.current?.close()} />
      </dialog>
      <div className="ws-lookup">
        <Search size={17} />
        <input
          aria-label="Search apps"
          placeholder="Search apps and shortcuts..."
          value={query}
          onFocus={() => setMenu("search")}
          onChange={(e) => {
            setMenu("search");
            setIndex(0);
            setQuery(e.target.value);
          }}
          onKeyDown={(e) => {
            if (!results.length) return;
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setIndex(
                (index + (e.key === "ArrowDown" ? 1 : -1) + results.length) %
                  results.length,
              );
            }
            if (e.key === "Enter") {
              const { href } = results[index] || results[0];
              if (isExternal(href))
                window.open(href, "_blank", "noopener,noreferrer");
              else router.push(href);
              close();
            }
          }}
        />
        {menu === "search" && query.trim() && (
          <div className="ws-dropdown">
            {results.length ? (
              results.map((s, i) => (
                <Destination
                  key={s.href}
                  href={s.href}
                  onClick={close}
                  className={index === i ? "ws-current" : ""}
                >
                  {s.name}
                  {isExternal(s.href) && <ArrowUpRight size={14} />}
                </Destination>
              ))
            ) : (
              <p>No matching apps</p>
            )}
          </div>
        )}
      </div>
      <button
        className="ws-notify"
        aria-label="Unread messages"
        aria-expanded={menu === "unread"}
        onClick={() => setMenu(menu === "unread" ? undefined : "unread")}
      >
        <Bell size={21} />
        {!!unread.length && (
          <b>{unread.reduce((sum, c) => sum + (c.unread || 0), 0)}</b>
        )}
      </button>
      <button
        className="ws-profile"
        aria-label="Account menu"
        aria-expanded={menu === "account"}
        onClick={() => setMenu(menu === "account" ? undefined : "account")}
      >
        <Identity />
        <ChevronDown size={16} />
      </button>
      {menu === "account" && (
        <div className="ws-dropdown">
          <Link onClick={close} href="/onboarding/profile">
            <User size={17} />
            Profile
          </Link>
          <Link onClick={close} href="/onboarding/settings">
            <Settings size={17} />
            Settings
          </Link>
          <button onClick={signOut}>
            <LogOut size={17} />
            Log out
          </button>
        </div>
      )}
      {menu === "unread" && (
        <div className="ws-dropdown">
          {unread.length ? (
            unread.map((c) => (
              <Link
                key={c.id}
                onClick={close}
                href={messages + "?chat=" + c.id}
              >
                {c.name} · {c.unread} unread
              </Link>
            ))
          ) : (
            <p>No unread messages</p>
          )}
        </div>
      )}
    </header>
  );
}
