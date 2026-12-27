export type Item = { text: string; done: boolean };
export type Note = {
  id: string;
  title: string;
  body: string;
  kind: "text" | "checklist";
  items: Item[];
  labels: string[];
  color: string;
  pinned: boolean;
  state: "active" | "archived" | "trash";
  due: string | null;
  version: number;
  created_at: string;
  updated_at: string;
};
export const colors = {
  paper: "#ffffff",
  sand: "#fff3ce",
  rose: "#fce2df",
  mint: "#ddf2e7",
  sky: "#e0eefb",
  lavender: "#ede4fa",
};
export const templates = [
  { name: "Blank note", title: "", body: "" },
  {
    name: "Meeting notes",
    title: "Meeting notes",
    body: "Date\n\nAttendees\n\nDiscussion\n\nDecisions\n\nNext steps",
  },
  {
    name: "Study session",
    title: "Study session",
    body: "Topic\n\nKey concepts\n\nExamples\n\nQuestions to revisit\n\nSummary",
  },
  {
    name: "Daily journal",
    title: "Daily journal",
    body: "Today I’m grateful for…\n\nWhat went well\n\nWhat I learned\n\nTomorrow’s focus",
  },
];
export function blank(): Note {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    title: "",
    body: "",
    kind: "text",
    items: [],
    labels: [],
    color: "paper",
    pinned: false,
    state: "active",
    due: null,
    version: 0,
    created_at: now,
    updated_at: now,
  };
}
export function markdown(n: Note) {
  return (
    "# " +
    (n.title || "Untitled") +
    "\n\n" +
    n.body +
    (n.kind === "checklist"
      ? "\n\n" +
        n.items
          .map((i) => "- [" + (i.done ? "x" : " ") + "] " + i.text)
          .join("\n")
      : "") +
    (n.labels.length ? "\n\nLabels — " + n.labels.join(", ") : "") +
    (n.due ? "\n\nDue — " + new Date(n.due).toLocaleString() : "")
  );
}
export function matches(n: Note, q: string) {
  return [n.title, n.body, ...n.labels, ...n.items.map((i) => i.text)]
    .join(" ")
    .toLowerCase()
    .includes(q.trim().toLowerCase());
}
