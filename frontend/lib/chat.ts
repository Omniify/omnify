export type Contact = {
  id: number;
  name: string;
  handle?: string;
  photo?: string | null;
  blocked?: boolean;
  unavailable?: boolean;
  preview?: string;
  time?: string;
  unread?: number;
  last?: number;
  mine?: boolean;
};
export type Message = {
  id: number;
  sender: number;
  content: string;
  time: string;
  edited: string | null;
  quote: string | null;
  replyId: number | null;
  deleted: string | null;
  read: string | null;
  delivered: string | null;
};
export function status(m: Pick<Message, "read" | "delivered">) {
  return m.read ? "Read" : m.delivered ? "Delivered" : "Sent";
}
export function mergeHistory(previous: Message[], incoming: Message[]) {
  const messages = new Map(previous.map((m) => [m.id, m]));
  for (const message of incoming) messages.set(message.id, message);
  return [...messages.values()].sort((a, b) => a.id - b.id);
}
export function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => Array.from(s)[0])
    .join("")
    .toUpperCase();
}
