"use client";
import { ChevronRight, LogOut, Settings, User } from "lucide-react";
import Link from "next/link";
import { apps } from "@/lib/workspace";
import {
  Destination,
  Identity,
  Mark,
  useWorkspace,
} from "@/components/workspace";

export function RightPanel() {
  const { pinned, signOut } = useWorkspace();
  return (
    <aside className="ws-rail">
      <section className="ws-panel">
        <h2>Your apps</h2>
        <p>Quick access to your shortcuts</p>
        {apps
          .filter((a) => pinned.includes(a.id))
          .map((a) => (
            <Destination
              key={a.id}
              href={a.href}
              className="ws-row ws-shortcut"
            >
              <Mark id={a.id} />
              <span>
                <strong>{a.name}</strong>
                <small>{a.hint}</small>
              </span>
              <ChevronRight />
            </Destination>
          ))}
      </section>
      <section className="ws-panel">
        <h2>Quick actions</h2>
        {apps
          .filter((a) => a.action)
          .map((a) => (
            <Destination key={a.id} className="ws-row" href={a.quick || a.href}>
              <Mark id={a.id} />
              <span>
                <strong>{a.action}</strong>
                <small>{a.name}</small>
              </span>
              <ChevronRight />
            </Destination>
          ))}
      </section>
      <section className="ws-panel">
        <h2>Account</h2>
        <div className="ws-row">
          <Identity />
        </div>
        <Link className="ws-row" href="/onboarding/profile">
          <User />
          Profile
          <ChevronRight />
        </Link>
        <Link className="ws-row" href="/onboarding/settings">
          <Settings />
          Settings
          <ChevronRight />
        </Link>
        <button className="ws-row" onClick={signOut}>
          <LogOut />
          Log out
          <ChevronRight />
        </button>
      </section>
    </aside>
  );
}
