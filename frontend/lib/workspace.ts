export const home = "/onboarding";
export const messages = home + "/messages";
export const apps = [
  {
    id: "gmail",
    name: "Gmail",
    hint: "Check your inbox",
    description: "Read and manage your email in Gmail.",
    href: "https://mail.google.com/",
    action: "Compose email",
    quick: "https://mail.google.com/mail/?view=cm&fs=1",
  },
  {
    id: "messages",
    name: "Messages",
    hint: "Your conversations",
    description: "Chat and stay connected with your contacts.",
    href: messages,
    action: "New message",
    quick: messages + "?new=1",
  },
  {
    id: "notion",
    name: "Notes",
    hint: "Ideas and checklists",
    description: "Capture ideas, make lists and organize your notes.",
    href: home + "/notes",
    action: "New note",
    quick: home + "/notes?new=1",
  },
  {
    id: "drive",
    name: "Google Drive",
    hint: "Your files",
    description: "Find, share and organize your files.",
    href: "https://drive.google.com/",
    action: "Open files",
  },
  {
    id: "calendar",
    name: "Google Calendar",
    hint: "Your schedule",
    description: "Check your schedule and upcoming events.",
    href: "https://calendar.google.com/",
    action: "Create event",
    quick: "https://calendar.google.com/calendar/u/0/r/eventedit",
  },
  {
    id: "slack",
    name: "Slack",
    hint: "Team channels",
    description: "Catch up with your team in Slack.",
    href: "https://app.slack.com/",
  },
];
export const sections = [
  { name: "Home", href: home },
  { name: "Apps", href: home + "/apps" },
  { name: "Messages", href: messages },
  { name: "Calendar", href: apps[4].href },
  { name: "Files", href: apps[3].href },
  { name: "Notes", href: apps[2].href },
  { name: "Settings", href: home + "/settings" },
];
export const isExternal = (href: string) => href.startsWith("https://");
export function searchApps(query: string) {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  const items = [
    ...apps,
    ...sections,
    { name: "Profile", href: home + "/profile" },
  ];
  return items.filter(
    (item, i) =>
      item.name.toLowerCase().includes(term) &&
      !items
        .slice(0, i)
        .some(
          (other) =>
            other.href === item.href && other.name.toLowerCase().includes(term),
        ),
  );
}
export function greeting(hour: number) {
  return hour < 12
    ? "Good morning"
    : hour < 17
      ? "Good afternoon"
      : "Good evening";
}
