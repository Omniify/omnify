"use client";
import { Plus, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Cards, Mark, useWorkspace } from "@/components/workspace";
import { RightPanel } from "@/components/ui/right-plane";
import { greeting, messages } from "@/lib/workspace";

function WelcomeArt() {
  return (
    <div aria-hidden className="ws-art">
      <svg viewBox="0 0 320 180" fill="none">
        <path d="M20 180Q90 90 125 110T225 80T325 22V180" fill="#c7efdf" />
        <path d="M143 180Q177 131 205 147T320 62V180" fill="#ade8d0" />
        <g stroke="#82bfae" strokeWidth="1.3">
          <path d="M160 143V44H108M172 116Q180 49 260 44M145 124Q123 72 32 72M177 115Q221 89 287 100M196 144H258" />
        </g>
        <rect
          x="99"
          y="85"
          width="148"
          height="82"
          rx="6"
          stroke="#134f43"
          strokeWidth="4"
          fill="#fbfffc"
        />
        <path
          d="M85 166H261Q259 175 245 175H102Q88 175 85 166"
          fill="#195f50"
        />
        <path d="M151 166H194L191 170H154Z" fill="#8edcc6" />
        <circle cx="173" cy="126" r="14" stroke="#04755e" strokeWidth="8" />
      </svg>
      {["gmail", "notion", "drive", "calendar", "messages"].map((id) => (
        <span key={id}>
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
              {greeting(new Date().getHours())}, {user.name.split(/\s+/)[0]}! 👋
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
                <Mark id="messages" />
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
