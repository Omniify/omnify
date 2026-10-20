import { AccountCard } from "./account-card";
import { ConnectedAppsCard } from "./connected-app-card";
import { QuickActionsCard } from "./quick-actions-card";

export function RightPanel() {
  return (
    <aside className="hidden w-full p-1.5 max-w-90 shrink-0 flex-col gap-4 xl:flex">
      <ConnectedAppsCard />
      <QuickActionsCard />
      <AccountCard name="User" email="user13@example.com" />
    </aside>
  );
}
