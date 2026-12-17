"use client";
import { Identity, useWorkspace } from "@/components/workspace";
import Link from "next/link";
export default function Profile() {
  const { signOut } = useWorkspace();
  return (
    <section className="ws-panel ws-subpage">
      <h1>Profile</h1>
      <div className="ws-row">
        <Identity />
      </div>
      <Link className="ws-row" href="/onboarding/settings">
        Settings →
      </Link>
      <button className="ws-row" onClick={signOut}>
        Log out
      </button>
    </section>
  );
}
