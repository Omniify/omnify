import type { ReactNode } from "react";
import {
  CalendarDays,
  CalendarPlus,
  FileText,
  HardDrive,
  Mail,
  MessageCircle,
  MessageSquarePlus,
  NotebookPen,
  Upload,
} from "lucide-react";

export type PanelLink = {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
};

const icon = "size-[18px]";

export const connectedApps: PanelLink[] = [
  {
    id: "gmail",
    title: "Gmail",
    description: "Check your inbox",
    href: "/onboarding/apps/gmail",
    icon: <Mail className={`${icon} text-red-500`} />,
  },
  {
    id: "messages",
    title: "Messages",
    description: "Your conversations",
    href: "/onboarding/message",
    icon: <MessageCircle className={`${icon} text-emerald-500`} />,
  },
  {
    id: "notion",
    title: "Notion",
    description: "Your workspace",
    href: "/onboarding/notes",
    icon: <FileText className={`${icon} text-slate-800`} />,
  },
  {
    id: "drive",
    title: "Google Drive",
    description: "Your files",
    href: "/onboarding/apps/drive",
    icon: <HardDrive className={`${icon} text-amber-500`} />,
  },
  {
    id: "calendar",
    title: "Google Calendar",
    description: "Your schedule",
    href: "/onboarding/calendar",
    icon: <CalendarDays className={`${icon} text-blue-500`} />,
  },
];

export const quickActions: PanelLink[] = [
  {
    id: "compose",
    title: "Compose Email",
    description: "Open Gmail",
    href: "/onboarding/apps/gmail?compose=1",
    icon: <Mail className={`${icon} text-red-500`} />,
  },
  {
    id: "new-message",
    title: "New Message",
    description: "Open Messages",
    href: "/onboarding/message?new=1",
    icon: <MessageSquarePlus className={`${icon} text-emerald-500`} />,
  },
  {
    id: "add-note",
    title: "Add Note",
    description: "Open Notion",
    href: "/onboarding/notes?new=1",
    icon: <NotebookPen className={`${icon} text-slate-800`} />,
  },
  {
    id: "upload",
    title: "Upload File",
    description: "Open Drive",
    href: "/onboarding/apps/drive?upload=1",
    icon: <Upload className={`${icon} text-amber-500`} />,
  },
  {
    id: "event",
    title: "Create Event",
    description: "Open Calendar",
    href: "/onboarding/calendar?new=1",
    icon: <CalendarPlus className={`${icon} text-blue-500`} />,
  },
];
