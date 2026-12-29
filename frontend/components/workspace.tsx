"use client";
import { createContext, useContext, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  MessageCircleMore,
  NotebookPen,
} from "lucide-react";
import { Avatar } from "./avatar";
import { type Contact } from "@/lib/chat";
import { apps, isExternal } from "@/lib/workspace";

export type Workspace = {
  user: Contact;
  setUser: (user: Contact) => void;
  email: string;
  chats: Contact[];
  setChats: (chats: Contact[]) => void;
  pinned: string[];
  toggle: (id: string) => void;
  signOut: () => void;
};
export const WorkspaceContext = createContext<Workspace | null>(null);
export function useWorkspace() {
  const state = useContext(WorkspaceContext);
  if (!state) throw Error("Workspace required");
  return state;
}

export function Destination({
  href,
  children,
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return isExternal(href) ? (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      title="Open in a new tab"
    >
      {children}
    </a>
  ) : (
    <Link className={className} href={href} onClick={onClick}>
      {children}
    </Link>
  );
}

export function Identity() {
  const { user, email } = useWorkspace();
  return (
    <>
      <Avatar person={user} />
      <span className="ws-identity">
        <strong>{user.name}</strong>
        {email && <small>{email}</small>}
      </span>
    </>
  );
}

export function Mark({ id }: { id: string }) {
  const marks: Record<string, ReactNode> = {
    gmail: (
      <svg viewBox="0 0 32 32">
        <path fill="#4285f4" d="M2 8v18q0 2 2 2h4V13Z" />
        <path fill="#34a853" d="M30 8v18q0 2-2 2h-4V13Z" />
        <path fill="#ea4335" d="M8 6l8 6 8-6v8l-8 6-8-6Z" />
        <path fill="#c5221f" d="M2 9q0-7 6-3v8L2 9Z" />
        <path fill="#fbbc04" d="M30 9q0-7-6-3v8l6-5Z" />
      </svg>
    ),
    messages: (
      <span className="ws-bubble">
        <MessageCircleMore size="88%" strokeWidth={2.3} />
      </span>
    ),
    notion: (
      <svg viewBox="0 0 32 32">
        <path
          d="M3 5l20-2 6 4v21L8 30l-5-5z"
          fill="white"
          stroke="#171717"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          stroke="#171717"
          strokeWidth="2"
          fill="none"
          d="M3 5l5 4 21-2M8 9v21"
        />
        <text x="11" y="25" fontSize="19" fontWeight="bold" fontFamily="serif">
          N
        </text>
      </svg>
    ),
    drive: (
      <svg viewBox="0 0 32 32">
        <path fill="#34a853" d="M11 3h10L7 28l-5-8z" />
        <path fill="#fbbc04" d="M11 3h10l10 17-5 8z" />
        <path fill="#4285f4" d="M2 20h29l-5 8H7Z" />
        <path fill="#188038" d="M11 3h10l-5 9z" />
        <path fill="#1967d2" d="M2 20h10l-5 8z" />
        <path fill="#ea4335" d="M21 20h10l-5 8z" />
      </svg>
    ),
    calendar: (
      <svg viewBox="0 0 32 32">
        <rect x="3" y="3" width="26" height="26" rx="3" fill="#4285f4" />
        <path fill="#fbbc04" d="M24 8h5v16h-5z" />
        <path fill="#34a853" d="M8 24h16v5H8z" />
        <path fill="#ea4335" d="M24 29v-5h5z" />
        <path fill="#fff" d="M8 8h16v16H8zM24 29h6v-6z" />
        <text x="9.5" y="20.5" fill="#1a73e8" fontSize="12" fontWeight="bold">
          31
        </text>
      </svg>
    ),
    slack: (
      <svg viewBox="0 0 32 32">
        {["#36c5f0", "#2eb67d", "#ecb22e", "#e01e5a"].map((color, i) => (
          <g key={color} fill={color} transform={`rotate(${90 * i} 16 16)`}>
            <rect x="2" y="9" rx="3" width="13" height="6" />
            <rect x="9" y="2" rx="3" width="6" height="6" />
          </g>
        ))}
      </svg>
    ),
  };
  return (
    <span aria-hidden className="ws-mark">
      {id === "notion" ? <NotebookPen color="#8b6c1f" /> : marks[id]}
    </span>
  );
}
export function Cards({ manage = false }: { manage?: boolean }) {
  const { pinned, toggle } = useWorkspace();
  return (
    <div className="ws-cards">
      {apps
        .filter((a) => manage || pinned.includes(a.id))
        .map((app) => (
          <div key={app.id} className="ws-tile">
            <Destination href={app.href} className="ws-launch">
              <span className="ws-icon">
                <Mark id={app.id} />
              </span>
              <strong>{app.name}</strong>
              <p>{app.description}</p>
              <span className="ws-tile-end">
                <small>
                  {isExternal(app.href) ? "External app" : "●  Connected"}
                </small>
                <b>
                  Open{" "}
                  {isExternal(app.href) ? (
                    <ArrowUpRight size={14} />
                  ) : (
                    <ArrowRight size={14} />
                  )}
                </b>
              </span>
            </Destination>
            {manage && app.id !== "messages" && (
              <button
                className="ws-pin"
                aria-pressed={pinned.includes(app.id)}
                onClick={() => toggle(app.id)}
              >
                {pinned.includes(app.id) ? "Remove from Home" : "Add to Home"}
              </button>
            )}
          </div>
        ))}
    </div>
  );
}
