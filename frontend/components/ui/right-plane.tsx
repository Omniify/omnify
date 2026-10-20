import { AccountCard } from "./account-card";
import { ConnectedAppsCard } from "./connected-app-card";
import { QuickActionsCard } from "./quick-actions-card";

export function RightPanel() {
  return (
    <aside className="hidden w-full max-w-[360px] shrink-0 flex-col gap-4 xl:flex">
      <ConnectedAppsCard />
      <QuickActionsCard />
      <AccountCard name="Uzwal Gaihre" email="uzwal@example.com" />
    </aside>
  );
}
