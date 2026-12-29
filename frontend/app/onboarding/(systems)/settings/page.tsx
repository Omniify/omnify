"use client";
import { useWorkspace } from "@/components/workspace";
import { ProfileEditor, BlockedPeople } from "@/components/profile-editor";
import Link from "next/link";
export default function Settings() {
  const { signOut } = useWorkspace();
  return (
    <section className="ws-panel ws-subpage">
      <h1>Settings</h1>
      <ProfileEditor />
      <BlockedPeople />
      <Link href="/onboarding/apps" className="ws-row">
        Manage Home shortcuts →
      </Link>
      <button onClick={signOut} className="ws-row">
        Log out
      </button>
    </section>
  );
}
