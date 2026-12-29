"use client";
import { useWorkspace } from "@/components/workspace";
import { ProfileEditor } from "@/components/profile-editor";
import Link from "next/link";
export default function Profile() {
  const { signOut } = useWorkspace();
  return (
    <section className="ws-panel ws-subpage">
      <h1>Profile</h1>
      <ProfileEditor />
      <Link className="ws-row" href="/onboarding/settings">
        Settings →
      </Link>
      <button className="ws-row" onClick={signOut}>
        Log out
      </button>
    </section>
  );
}
