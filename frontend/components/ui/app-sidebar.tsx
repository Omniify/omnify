"use client";
import {
  CalendarDays,
  FileText,
  Folder,
  House,
  LayoutGrid,
  MessageCircle,
  Settings,
  X,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { home, sections } from "@/lib/workspace";
import { Destination } from "@/components/workspace";

const icons = [
  House,
  LayoutGrid,
  MessageCircle,
  CalendarDays,
  Folder,
  FileText,
  Settings,
];
export function AppSidebar({ close }: { close?: () => void }) {
  const path = usePathname();
  return (
    <div className="ws-nav">
      <div className="ws-brand">
        <Link href={home} onClick={close}>
          <span className="ws-ring" />
          Omnify
        </Link>
        {close && (
          <button aria-label="Close navigation" onClick={close}>
            <X size={20} />
          </button>
        )}
      </div>
      <nav aria-label="Main navigation">
        {sections.map(({ name, href }, i) => {
          const Icon = icons[i];
          return (
            <Destination
              key={name}
              href={href}
              className={path === href ? "ws-current" : ""}
              onClick={close}
            >
              <Icon size={21} strokeWidth={1.8} />
              {name}
            </Destination>
          );
        })}
      </nav>
      <div className="ws-tip">
        <div>
          <span className="ws-ring" />
          Omnify
        </div>
        <b>Your apps. One place.</b>
        <p>Choose the shortcuts you use most.</p>
        <Link href="/onboarding/apps" onClick={close}>
          Manage apps →
        </Link>
      </div>
    </div>
  );
}
