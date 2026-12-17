"use client";
import { Cards } from "@/components/workspace";
import Link from "next/link";
export default function Apps() {
  return (
    <section className="ws-panel ws-subpage">
      <div className="ws-title">
        <div>
          <h1>Apps</h1>
          <p>
            Choose which shortcuts appear on Home on this device. External apps
            open in a new tab.
          </p>
        </div>
        <Link className="ws-primary" href="/onboarding">
          Done
        </Link>
      </div>
      <Cards manage />
    </section>
  );
}
