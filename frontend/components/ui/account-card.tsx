"use client";
import { LogOut, Settings, User } from "lucide-react";
import { PanelCard } from "./panel-card";
import { LinkRow } from "./link-row";

import { useRouter } from "next/navigation";
type AccountCardProps = {
  name: string;
  email: string;
  onLogout?: () => void;
};

export function AccountCard({ name, email, onLogout }: AccountCardProps) {
  const router = useRouter();
  // logout funtion
  const handleLogout = () => {
    localStorage.removeItem("user_token");

    onLogout?.();
    router.push("/");
  };

  return (
    <PanelCard title="Account">
      <div className="mb-1 flex items-center gap-3 px-1 py-2">
        <span className="flex size-9 items-center justify-center rounded-full bg-[#075C38] text-white">
          <User className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-slate-900">
            {name}
          </p>
          <p className="truncate text-[11px] text-slate-500">{email}</p>
        </div>
      </div>

      <div className="flex flex-col divide-y divide-slate-100 border-t border-slate-100">
        <LinkRow
          variant="plain"
          href="/onboarding/profile"
          title="Profile"
          description="Manage your personal information"
          icon={<User className="size-4 text-slate-700" />}
        />
        <LinkRow
          variant="plain"
          href="/onboarding/settings"
          title="Settings"
          description="App preferences & notifications"
          icon={<Settings className="size-4 text-slate-700" />}
        />
        <LinkRow
          variant="plain"
          tone="danger"
          onClick={handleLogout}
          title="Log out"
          description="Sign out from Omnify"
          icon={<LogOut className="size-4 text-red-400/80" />}
        />
      </div>
    </PanelCard>
  );
}
