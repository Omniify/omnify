import {
  Bell,
  CalendarDays,
  FileText,
  Folder,
  House,
  LayoutGrid,
  MessageCircle,
  Search,
  Settings,
} from "lucide-react";
import { OmnifyLogo, OmnifyMark } from "@/components/ui/omnify-logo";
import { Mark } from "@/components/workspace";
import { apps, sections } from "@/lib/workspace";
import styles from "./previews.module.css";

const icons = [
  House,
  LayoutGrid,
  MessageCircle,
  CalendarDays,
  Folder,
  FileText,
  Settings,
];

// Live markup lets the illustrations inherit the same branding as the actual workspace.
export function DashboardPreview() {
  return (
    <div className={styles.frame} aria-hidden="true">
      <div className={styles.dashboard}>
        <div className={styles.sidebar}>
          <OmnifyLogo />
          {sections.map(({ name }, index) => {
            const Icon = icons[index];
            return (
              <span key={name}>
                <Icon />
                {name}
              </span>
            );
          })}
        </div>
        <div className={styles.main}>
          <div className={styles.toolbar}>
            <span>
              <Search />
              Search apps
            </span>
            <Bell />
            <b>AK</b>
          </div>
          <strong>Good morning, Alex</strong>
          <p>Here’s your workspace for today.</p>
          <div className={styles.tiles}>
            {apps.map(({ name, id, hint }) => (
              <div key={id}>
                <Mark id={id} />
                <b>{name}</b>
                <small>{hint}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function IntegrationPreview() {
  return (
    <div className={styles.frame} aria-hidden="true">
      <div className={styles.map}>
        <svg
          viewBox="0 0 100 60"
          fill="none"
          stroke="#50bf94"
          strokeWidth=".32"
          strokeDasharray="1 1"
        >
          <path d="M15 14L85 46M15 46L85 14M50 7V53" />
        </svg>
        {apps.map(({ id }, i) => (
          <span
            key={id}
            style={{
              left: [15, 50, 85][i % 3] + "%",
              top: (i < 3 ? 1 : -1) * (i % 3 === 1 ? -38 : -26) + 50 + "%",
            }}
          >
            <Mark id={id} />
          </span>
        ))}
        <span className={styles.center}>
          <OmnifyMark decorative />
        </span>
      </div>
    </div>
  );
}
