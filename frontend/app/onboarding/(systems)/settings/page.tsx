"use client";
import { useWorkspace } from "@/components/workspace";
import Link from "next/link";
export default function Settings() {
  const { signOut } = useWorkspace();
  return (
    <section className="ws-panel ws-subpage">
      <h1>Settings</h1>
      <Link href="/onboarding/profile" className="ws-row">
        View profile →
      </Link>
      <Link href="/onboarding/apps" className="ws-row">
        Manage Home shortcuts →
      </Link>
      <button onClick={signOut} className="ws-row">
        Log out
      </button>
    </section>
  );
}
