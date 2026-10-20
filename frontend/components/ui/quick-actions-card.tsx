import { PanelCard } from "./panel-card";
import { LinkRow } from "./link-row";
import { quickActions } from "@/components/data";

export function QuickActionsCard() {
  return (
    <PanelCard title="Quick Actions">
      <div className="flex flex-col divide-y divide-slate-100">
        {quickActions.map((action) => (
          <LinkRow key={action.id} {...action} variant="plain" />
        ))}
      </div>
    </PanelCard>
  );
}
