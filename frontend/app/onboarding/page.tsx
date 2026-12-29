"use client";
import { Plus, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Cards, Mark, useWorkspace } from "@/components/workspace";
import { Avatar } from "@/components/avatar";
import { RightPanel } from "@/components/ui/right-plane";
import { greeting, messages } from "@/lib/workspace";

// Tile centers and connectors share the illustration's 320 × 180 coordinate system.
const connections = [
  { id: "gmail", x: 37, y: 75, line: "C80 75 78 103 106 103" },
  { id: "notion", x: 110, y: 36, line: "C110 71 139 54 139 92" },
  { id: "drive", x: 207, y: 36, line: "C207 71 180 54 180 92" },
  { id: "calendar", x: 282, y: 75, line: "C247 75 251 104 225 104" },
  { id: "messages", x: 282, y: 135, line: "H225" },
];

function WelcomeArt() {
  return (
    <div aria-hidden className="ws-art">
      <svg viewBox="0 0 320 180" fill="none">
        <path d="M0 180C98 44 165 152 320 15V180Z" fill="#c7efdf" />
        <path d="M112 180C177 110 237 177 320 76V180Z" fill="#ade8d0" />
        <g stroke="#77b9a5" strokeWidth="1.5">
          {connections.map(({ id, x, y, line }) => (
            <path key={id} d={`M${x} ${y} ${line}`} />
          ))}
        </g>
        <rect
          x="85"
          y="86"
          width="150"
          height="78"
          rx="6"
          stroke="#134f43"
          strokeWidth="4"
          fill="#fbfffc"
        />
        <path d="M71 163H249Q246 173 232 173H88Q74 173 71 163" fill="#195f50" />
        <path d="M138 163H182L179 167H141Z" fill="#8edcc6" />
        <circle cx="160" cy="125" r="14" stroke="#04755e" strokeWidth="8" />
      </svg>
      {connections.map(({ id, x, y }) => (
        <span
          key={id}
          style={{ left: `${(x / 320) * 100}%`, top: `${(y / 180) * 100}%` }}
        >
          <Mark id={id} />
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  const { user, chats } = useWorkspace();
  return (
    <div className="ws-home">
      <div className="ws-center">
        <section className="ws-welcome">
          <div>
            <h1>
              {greeting(new Date().getHours())}, {user.name.split(/\s+/)[0]}!&nbsp;👋
            </h1>
            <p>Everything you need, all in one place.</p>
          </div>
          <WelcomeArt />
        </section>
        <section className="ws-panel">
          <div className="ws-title">
            <div>
              <h2>My apps</h2>
              <p>Choose an app to get started.</p>
            </div>
            <Link href="/onboarding/apps" className="ws-primary">
              <Plus size={16} />
              Manage apps
            </Link>
          </div>
          <Cards />
        </section>
        <section className="ws-panel">
          <div className="ws-title">
            <div>
              <h2>Recent activity</h2>
              <p>Your latest conversations</p>
            </div>
            <Link href={messages}>
              View all <ArrowRight size={15} />
            </Link>
          </div>
          {chats.length ? (
            chats.slice(0, 5).map((c) => (
              <Link
                className="ws-row ws-recent"
                key={c.id}
                href={messages + "?chat=" + c.id}
              >
                <Avatar person={c} />
                <span>
                  <strong>{c.name}</strong>
                  <small>
                    {c.mine ? "You: " : ""}
                    {c.preview}
                  </small>
                </span>
                <time>
                  {c.time &&
                    new Date(c.time).toLocaleString([], {
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                </time>
              </Link>
            ))
          ) : (
            <Link className="ws-row" href={messages + "?new=1"}>
              <Mark id="messages" />
              Start your first conversation <ArrowRight />
            </Link>
          )}
        </section>
      </div>
      <RightPanel />
    </div>
  );
}
