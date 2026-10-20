import { PanelCard } from "./panel-card";
import { LinkRow } from "./link-row";
import { connectedApps } from "@/components/data";

export function ConnectedAppsCard() {
  return (
    <PanelCard
      title="Your Connected Apps"
      description="Quick access to your most used apps."
    >
      <div className="flex flex-col gap-2">
        {connectedApps.map((app) => (
          <LinkRow key={app.id} {...app} variant="card" />
        ))}
      </div>
    </PanelCard>
  );
}
