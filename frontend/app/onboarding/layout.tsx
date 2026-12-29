"use client";
import { OmnifyLoader } from "@/components/ui/omnify-loader";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AppSidebar } from "@/components/ui/app-sidebar";
import { DashboardHeader } from "@/components/ui/dashboard-header";
import { WorkspaceContext } from "@/components/workspace";
import { BACKENDAPI } from "@/types/url";
import { apps, messages } from "@/lib/workspace";
import type { Contact } from "@/lib/chat";
import "./workspace.css";

function signOut() {
  localStorage.removeItem("workspace_account");
  localStorage.removeItem("user_token");
  location.replace("/login");
}
const all = apps.map((app) => app.id);
function preferences(id: number) {
  try {
    const account = JSON.parse(
      localStorage.getItem("workspace_account") || "null",
    );
    const saved = JSON.parse(localStorage.getItem("shortcuts:" + id) || "null");
    return {
      email: account?.id === id ? account.email : "",
      pinned: Array.isArray(saved)
        ? all.filter((k) => k === "messages" || saved.includes(k))
        : all,
    };
  } catch {
    return { email: "", pinned: all };
  }
}
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const path = usePathname();
  const [user, setUser] = useState<Contact>();
  const [chats, setChats] = useState<Contact[]>([]);
  const [email, setEmail] = useState("");
  const [pinned, setPinned] = useState(all);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem("user_token");
    if (!token) {
      location.replace("/login");
      return;
    }
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch(BACKENDAPI + "/api/v1/c/inbox", {
          cache: "no-store",
          signal: controller.signal,
          headers: { Authorization: "Bearer " + token },
        });
        if (
          controller.signal.aborted ||
          localStorage.getItem("user_token") !== token
        )
          return;
        if (res.status === 401) {
          signOut();
          return;
        }
        if (!res.ok) throw Error();
        const data = await res.json();
        if (controller.signal.aborted) return;
        const prefs = preferences(data.user.id);
        setEmail(prefs.email);
        setPinned(prefs.pinned);
        setChats(data.chats);
        setUser(data.user);
        setFailed(false);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    function check() {
      if (localStorage.getItem("user_token") !== token) {
        location.reload();
        return;
      }
      if (path !== messages && document.visibilityState === "visible") load();
    }
    function storage(e: StorageEvent) {
      if (e.key === "user_token" || e.key === null) check();
    }
    window.addEventListener("storage", storage);
    window.addEventListener("pageshow", check);
    document.addEventListener("visibilitychange", check);
    load();
    return () => {
      controller.abort();
      window.removeEventListener("storage", storage);
      window.removeEventListener("pageshow", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, [path]);
  if (!user)
    return (
      <div className="ws-loading">
        {failed ? (
          <>
            <p>Couldn’t load your dashboard.</p>
            <button onClick={() => location.reload()}>Retry</button>
            <button onClick={signOut}>Log out</button>
          </>
        ) : (
          <OmnifyLoader />
        )}
      </div>
    );
  function toggle(id: string) {
    if (id === "messages" || !user) return;
    const next = pinned.includes(id)
      ? pinned.filter((k) => k !== id)
      : [...pinned, id];
    localStorage.setItem("shortcuts:" + user.id, JSON.stringify(next));
    setPinned(next);
  }
  return (
    <WorkspaceContext.Provider
      value={{ user, setUser, email, chats, setChats, pinned, toggle, signOut }}
    >
      <div className="ws-shell">
        <aside className="ws-sidebar">
          <AppSidebar />
        </aside>
        <div className="ws-body">
          <DashboardHeader key={"header:" + path} />
          <div
            className={path === messages ? "ws-messages" : "ws-scroll"}
            key={path}
          >
            {children}
          </div>
        </div>
      </div>
    </WorkspaceContext.Provider>
  );
}
