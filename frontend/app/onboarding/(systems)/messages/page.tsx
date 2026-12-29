"use client";
import { Avatar } from "@/components/avatar";
import { OmnifyLoader } from "@/components/ui/omnify-loader";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useWorkspace } from "@/components/workspace";
import { io, type Socket } from "socket.io-client";
import {
  ArrowLeft,
  Ban,
  ShieldCheck,
  Check,
  CheckCheck,
  MessageCircle,
  MessageSquarePlus,
  MoreHorizontal,
  Pencil,
  Reply,
  Search,
  SendHorizontal,
  Smile,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { BACKENDAPI } from "@/types/url";
import { mergeHistory, status, type Contact, type Message } from "@/lib/chat";
import {
  chatRequest as get,
  type Reading,
  readPreferences,
  localReading,
} from "@/lib/translation";
import { LanguageButton, LanguageDialog, IncomingText } from "./translation";
import "./chat.css";

const clock = (time: string) =>
  new Date(time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
const day = (time: string) =>
  new Date(time).toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
export default function Chats() {
  const router = useRouter();
  const [me, setMe] = useState<Contact>();
  const [reading, setReading] = useState<Reading>();
  const [languageOpen, setLanguageOpen] = useState(false);
  const account = me?.id;
  useEffect(() => {
    if (!account || languageOpen) return;
    let current = true;
    const refresh = () =>
      readPreferences(account).then((data) => {
        if (current) setReading(data);
      });
    void refresh();
    window.addEventListener("focus", refresh);
    return () => {
      current = false;
      window.removeEventListener("focus", refresh);
    };
  }, [account, languageOpen]);
  function openLanguage() {
    if (!account) return;
    if (!reading) setReading(localReading(account));
    setLanguageOpen(true);
  }
  const languageButton = (
    <LanguageButton reading={reading} open={openLanguage} />
  );
  const { chats, setChats } = useWorkspace();
  const params = useSearchParams();
  const [request, setRequest] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Contact[]>([]);
  const [selected, setSelected] = useState<Contact>();
  const [connection, setConnection] = useState<Socket>();
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState(false);
  const [unread, setUnread] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const term = query.trim();
  useEffect(() => {
    const key = params.toString();
    if (key === request) return;
    const contact = chats.find((c) => c.id === Number(params.get("chat")));
    if (params.has("chat") && !contact && !me) return;
    const frame = requestAnimationFrame(() => {
      setRequest(key);
      if (contact) {
        setSelected(contact);
        setQuery("");
        setUnread(false);
      }
      if (params.get("new") === "1") {
        setSelected(undefined);
        search.current?.focus();
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [chats, me, params, request]);
  useEffect(() => {
    const token = localStorage.getItem("user_token");
    if (!token) {
      router.replace("/login");
      return;
    }
    const socket = io(BACKENDAPI, {
      auth: { token },
      transports: ["websocket", "polling"],
      tryAllTransports: true,
    });
    let version = 0;
    async function refresh() {
      const current = ++version;
      try {
        const data = await get<{ user: Contact; chats: Contact[] }>("inbox");
        if (current !== version) return;
        setMe(data.user);
        setChats(data.chats);
        setError(false);
        for (const chat of data.chats)
          if (chat.unread && !chat.blocked && !chat.unavailable)
            socket.emit("receipt", { toUserId: chat.id, through: chat.last });
      } catch {
        if (current === version) setError(true);
      }
    }
    socket.on("connect", () => {
      setConnected(true);
      setConnection(socket);
      refresh();
    });
    socket.on("disconnect", (reason) => {
      setConnected(false);
      if (reason === "io server disconnect") router.replace("/login");
    });
    socket.on("connect_error", (err) => {
      setError(true);
      if (err.message === "Sign in again") router.replace("/login");
    });
    socket.on("changed", refresh);
    refresh();
    return () => {
      version++;
      socket.removeAllListeners();
      socket.disconnect();
    };
  }, [router, setChats]);
  useEffect(() => {
    if (term.length < 2) return;
    let current = true;
    const timer = setTimeout(
      () =>
        get<Contact[]>("search/users?query=" + encodeURIComponent(term))
          .then((rows) => {
            if (current) setResults(rows);
          })
          .catch(() => {
            if (current) toast.error("Search failed");
          }),
      230,
    );
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [term]);
  const list =
    term.length >= 2
      ? results
      : chats.filter((c) =>
          term
            ? c.name.toLowerCase().includes(term.toLowerCase())
            : !unread || c.unread,
        );
  return (
    <div className={"chat-app " + (selected ? "opened" : "")}>
      {languageOpen && reading && account && (
        <LanguageDialog
          account={account}
          reading={reading}
          save={setReading}
          close={() => setLanguageOpen(false)}
        />
      )}
      <section className="contacts">
        <div className="inbox-title">
          <h1>Messages</h1>
          <button
            aria-label="New message"
            title="New chat"
            onClick={() => {
              setSelected(undefined);
              setUnread(false);
              setQuery("");
              search.current?.focus();
            }}
          >
            <MessageSquarePlus /> New message
          </button>
        </div>
        <label className="search">
          <Search size={17} />
          <input
            ref={search}
            placeholder="Search by name, @ID or email"
            maxLength={255}
            value={query}
            onChange={(e) => {
              setResults([]);
              setQuery(e.target.value);
            }}
          />
          {query && (
            <button aria-label="Clear search" onClick={() => setQuery("")}>
              <X />
            </button>
          )}
        </label>
        {!term && (
          <div className="filters">
            {["All", "Unread"].map((f, i) => (
              <button
                key={f}
                aria-pressed={unread === !!i}
                onClick={() => setUnread(!!i)}
              >
                {f}
              </button>
            ))}
          </div>
        )}
        <div className="people">
          {list.map((c) => (
            <button
              key={c.id}
              aria-current={c.id === selected?.id}
              onClick={() => {
                setSelected(c);
                setQuery("");
                setUnread(false);
              }}
            >
              <Avatar person={c} className="portrait" />
              <span className="summary">
                <strong>{c.name}</strong>
                <small>
                  {c.blocked
                    ? "Blocked"
                    : c.unavailable
                      ? "Messaging unavailable"
                      : term || !c.preview
                        ? "@" + c.handle
                        : (c.mine ? "You: " : "") + c.preview}
                </small>
              </span>
              <span className="stamp">
                {c.time && clock(c.time)}
                {!!c.unread && <b>{c.unread}</b>}
              </span>
            </button>
          ))}
          {!list.length && (
            <p className="hint">
              {!me
                ? "Connecting to chat…"
                : term
                  ? term.length === 1
                    ? "Enter at least two characters"
                    : "No matching contacts"
                  : unread
                    ? "You’re all caught up"
                    : "Find someone above to start your first chat."}
            </p>
          )}
        </div>
        <footer>
          {me && <Avatar person={me} className="portrait" />}
          <span className="summary">
            <strong>{me?.name || "Omnify"}</strong>
            <small role="status">
              {me?.handle && "@" + me.handle + " · "}
              {error
                ? "Connection interrupted · retrying"
                : connected
                  ? "Connected"
                  : "Connecting…"}
            </small>
          </span>
          {error && <button onClick={() => location.reload()}>Retry</button>}
          {me && languageButton}
        </footer>
      </section>
      {selected && me && connection ? (
        <Thread
          key={selected.id}
          languageButton={languageButton}
          reading={reading}
          me={me}
          person={selected}
          socket={connection}
          connected={connected}
          back={() => setSelected(undefined)}
        />
      ) : (
        <section className="welcome">
          <div>
            <span>
              <MessageCircle size={42} />
            </span>
            <h2>{selected ? "Connecting…" : "Your conversations"}</h2>
            <p>Select a chat or search for someone to send a message.</p>
            <button
              onClick={() => {
                setSelected(undefined);
                search.current?.focus();
              }}
            >
              <MessageSquarePlus size={18} />
              New chat
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

type History = { messages: Message[]; more: boolean; person?: Contact };
function Thread({
  languageButton,
  reading,
  person: initial,
  me,
  socket,
  connected,
  back,
}: {
  person: Contact;
  languageButton: React.ReactNode;
  reading?: Reading;
  me: Contact;
  socket: Socket;
  connected: boolean;
  back: () => void;
}) {
  const [person, setPerson] = useState(initial);
  const restricted = !!(person.blocked || person.unavailable);
  const details = useRef<HTMLDialogElement>(null);
  const [changing, setChanging] = useState(false);
  const [rows, setRows] = useState<Message[]>([]);
  const [more, setMore] = useState(false);
  const [finding, setFinding] = useState(false);
  const oldestLoaded = useRef<number | undefined>(undefined);

  const [online, setOnline] = useState(false);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [action, setAction] = useState<{
    mode: "Reply" | "Edit";
    id: number;
  }>();
  const [menu, setMenu] = useState<number>();
  const [emojis, setEmojis] = useState(false);
  const [sending, setSending] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const thread = useRef<HTMLElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const bottom = useRef(true);
  const retry = useRef({ key: "", uuid: "" });
  const last = rows.at(-1)?.id;
  const visibleStart = useRef<number | undefined>(undefined);
  useEffect(() => {
    const element = thread.current;
    const viewport = window.visualViewport;
    if (!element || !viewport) return;

    // Phone keyboards can shrink and pan the visible area without resizing
    // the layout viewport. Leave pinch zoom under the browser's control.
    const fit = () => {
      if (viewport.scale !== 1) return;
      const box = log.current;
      // A pending scroll event can run before ResizeObserver and mistake
      // a shorter viewport for the reader scrolling up.
      const follow = box && bottom.current;
      element.style.setProperty("--thread-height", viewport.height + "px");
      element.style.setProperty("--thread-top", viewport.offsetTop + "px");
      if (follow) box.scrollTop = box.scrollHeight;
    };
    fit();
    viewport.addEventListener("resize", fit);
    viewport.addEventListener("scroll", fit);
    return () => {
      viewport.removeEventListener("resize", fit);
      viewport.removeEventListener("scroll", fit);
    };
  }, []);

  useEffect(() => {
    visibleStart.current = rows[0]?.id;
  }, [rows]);
  const focus = rows.find((m) => m.id === action?.id);
  const peer = person.id;
  async function toggleBlock() {
    setChanging(true);
    try {
      const next = await get<Contact>(
        "blocks/" + peer,
        person.blocked ? "DELETE" : "PUT",
      );
      setPerson(next);
      setAction(undefined);
      setMenu(undefined);
      setEmojis(false);
      details.current?.close();
      toast.success(next.blocked ? "Account blocked" : "Account unblocked");
    } catch {
      toast.error("Could not update this block. Try again.");
    } finally {
      setChanging(false);
    }
  }
  useEffect(() => {
    let version = 0,
      timer: ReturnType<typeof setTimeout>;
    async function refresh(id = peer) {
      if (id !== peer) return;
      const current = ++version;
      try {
        const data = await get<History>("messages/" + peer);
        if (current !== version) return;
        // Refresh older pages too after an edit, a deletion or a long disconnect.
        let messages = data.messages;
        let hasOlder = data.more;
        while (
          hasOlder &&
          oldestLoaded.current &&
          messages[0]?.id > oldestLoaded.current
        ) {
          const page = await get<History>(
            "messages/" + peer + "?before=" + messages[0].id,
          );
          if (current !== version) return;
          messages = mergeHistory(page.messages, messages);
          hasOlder = page.more;
        }

        if (data.person) setPerson(data.person);
        setRows((old) => mergeHistory(old, messages));
        setMore(hasOlder);
        setLoaded(true);
        setFailed(false);
      } catch {
        if (version === current) setFailed(true);
      }
    }
    function watch() {
      // On reconnect fetch back to the last visible window so no messages are skipped.
      if (!oldestLoaded.current) oldestLoaded.current = visibleStart.current;
      socket.emit("watch", peer);
      refresh();
    }
    function presence(p: { id: number; online: boolean }) {
      if (p.id !== peer) return;
      setOnline(p.online);
      if (!p.online) setTyping(false);
    }
    function signal(p: { id: number; active: boolean }) {
      if (p.id !== peer) return;
      clearTimeout(timer);
      setTyping(p.active);
      timer = setTimeout(() => setTyping(false), 2500);
    }
    function relationship(id: number) {
      if (id !== peer) return;
      setOnline(false);
      setTyping(false);
      watch();
    }
    socket.on("relationship", relationship);
    socket.on("presence", presence);
    socket.on("typing", signal);
    socket.on("connect", watch);
    socket.on("changed", refresh);
    watch();
    return () => {
      version++;
      clearTimeout(timer);
      socket.off("changed", refresh);
      socket.off("connect", watch);
      socket.off("relationship", relationship);
      socket.off("presence", presence);
      socket.off("typing", signal);
      if (socket.connected) {
        socket.emit("typing", false);
        socket.emit("watch", null);
      }
    };
  }, [peer, socket]);
  useEffect(() => {
    const box = log.current;
    if (!box || !last || finding) return;
    if (bottom.current) box.scrollTop = box.scrollHeight;
    function seen() {
      if (!box) return;
      bottom.current = box.scrollHeight - box.clientHeight - box.scrollTop < 32;
      if (
        bottom.current &&
        document.visibilityState === "visible" &&
        socket.connected &&
        !restricted
      )
        socket.emit("receipt", {
          toUserId: peer,
          through: last,
          read: true,
        });
    }
    seen();
    // Follow the latest bubble on keyboard, draft and translation resizes
    // only when the reader was already at the bottom.
    const resize = new ResizeObserver(() => {
      if (bottom.current) box.scrollTop = box.scrollHeight;
    });
    resize.observe(box);
    for (const child of Array.from(box.children)) resize.observe(child);
    box.addEventListener("scroll", seen);
    document.addEventListener("visibilitychange", seen);
    return () => {
      resize.disconnect();
      box.removeEventListener("scroll", seen);
      document.removeEventListener("visibilitychange", seen);
    };
  }, [last, peer, socket, connected, finding, restricted]);
  async function older() {
    try {
      const data = await get<History>(
        "messages/" + peer + "?before=" + rows[0].id,
      );
      oldestLoaded.current = data.messages[0]?.id ?? rows[0].id;

      setRows((old) => mergeHistory(data.messages, old));
      setMore(data.more);
    } catch {
      toast.error("Could not load older messages");
    }
  }
  async function submit(remove?: number) {
    if (restricted || !connected || sending || (!remove && !draft.trim()))
      return;
    const editing = action?.mode === "Edit";
    const key = JSON.stringify([peer, draft, action]);
    if (key !== retry.current.key)
      retry.current = { key, uuid: crypto.randomUUID() };
    setSending(true);
    try {
      const result = await socket
        .timeout(10000)
        .emitWithAck(remove || editing ? "revise" : "sendMessage", {
          toUserId: peer,
          id: remove || action?.id,
          remove: !!remove,
          content: draft,
          clientId: retry.current.uuid,
          replyTo: action?.id,
        });
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      if (!remove) {
        if (!editing) bottom.current = true;
        retry.current.key = "";
        setDraft("");
        setAction(undefined);
        setEmojis(false);
        socket.emit("typing", false);
      }
    } catch {
      toast.error("No confirmation. Retry to sync this message.");
    } finally {
      setSending(false);
      input.current?.focus();
    }
  }
  return (
    <section className="thread" ref={thread}>
      <header>
        <button className="back" aria-label="Back to chats" onClick={back}>
          <ArrowLeft />
        </button>
        <button
          className="show-person"
          onClick={() => details.current?.showModal()}
          aria-label="View contact"
        >
          <Avatar person={person} className="portrait" />
          <span className="summary">
            <strong>{person.name}</strong>
            <small aria-live="polite">
              {person.blocked
                ? "Blocked"
                : person.unavailable
                  ? "Messaging unavailable"
                  : !connected
                    ? "Reconnecting…"
                    : typing
                      ? "typing…"
                      : online
                        ? "Online"
                        : "Offline"}
            </small>
          </span>
        </button>
        {languageButton}
        <button aria-label="Find messages" onClick={() => setFinding(!finding)}>
          <Search />
        </button>
        <button
          title={person.blocked ? "Unblock user" : "Block user"}
          aria-label={person.blocked ? "Unblock user" : "Block user"}
          onClick={() => details.current?.showModal()}
        >
          {person.blocked ? <ShieldCheck /> : <Ban />}
        </button>
      </header>
      <dialog
        className="contact-card"
        aria-labelledby="contact-title"
        ref={details}
      >
        <button
          className="dismiss-contact"
          aria-label="Close contact"
          onClick={() => details.current?.close()}
        >
          <X size={20} />
        </button>
        <Avatar person={person} className="portrait" />
        <h2 id="contact-title">{person.name}</h2>
        <p>@{person.handle}</p>
        <p>
          {person.blocked
            ? "You blocked this account. Your chat history is still here."
            : "Blocking stops messages."}
        </p>
        <button disabled={changing} onClick={toggleBlock}>
          {person.blocked ? "Unblock account" : "Block account"}
        </button>
      </dialog>
      {finding && (
        <FindMessages
          peer={peer}
          socket={socket}
          close={() => setFinding(false)}
        />
      )}
      <div
        ref={log}
        className="history"
        role="log"
        aria-label="Messages"
        onClick={() => {
          setMenu(undefined);
          setEmojis(false);
        }}
      >
        {failed ? (
          <button onClick={() => location.reload()}>Reload conversation</button>
        ) : !loaded ? (
          <OmnifyLoader variant="inline" label="Loading messages" />
        ) : !rows.length ? (
          <p className="hint">Say hello to {person.name}.</p>
        ) : (
          more && (
            <button className="earlier" onClick={older}>
              Load earlier messages
            </button>
          )
        )}
        {rows.map((m, i) => {
          const mine = m.sender === me.id;
          return (
            <div key={m.id}>
              {(!i || day(m.time) !== day(rows[i - 1].time)) && (
                <div className="date">{day(m.time)}</div>
              )}
              <div className={"line " + (mine ? "mine" : "")}>
                <article>
                  {m.replyId && !m.deleted && (
                    <blockquote>{m.quote}</blockquote>
                  )}
                  {m.deleted ? (
                    <em>Message deleted</em>
                  ) : !mine &&
                    reading &&
                    reading.mode !== "off" &&
                    /\p{L}/u.test(m.content) ? (
                    <IncomingText
                      key={[
                        me.id,
                        m.id,
                        m.edited,
                        reading.mode,
                        reading.language,
                      ].join(":")}
                      message={m}
                      reading={reading}
                    />
                  ) : (
                    <span dir="auto">{m.content}</span>
                  )}
                  <small>
                    {m.edited && !m.deleted && "edited "}
                    {clock(m.time)}
                    {mine && (
                      <span
                        aria-label={status(m)}
                        title={status(m)}
                        className={m.read ? "read" : ""}
                      >
                        {m.delivered ? (
                          <CheckCheck size={16} />
                        ) : (
                          <Check size={16} />
                        )}
                      </span>
                    )}
                  </small>
                  {!restricted && !m.deleted && (
                    <button
                      aria-label="Message options"
                      className="options"
                      onClick={(e) => {
                        e.stopPropagation();
                        setMenu(menu === m.id ? undefined : m.id);
                      }}
                    >
                      <MoreHorizontal size={16} />
                    </button>
                  )}
                  {!restricted && menu === m.id && !m.deleted && (
                    <div className="choices">
                      <button
                        onClick={() => {
                          setAction({ mode: "Reply", id: m.id });
                          input.current?.focus();
                        }}
                      >
                        <Reply />
                        Reply
                      </button>
                      {mine && (
                        <>
                          <button
                            onClick={() => {
                              setAction({ mode: "Edit", id: m.id });
                              setDraft(m.content);
                              input.current?.focus();
                            }}
                          >
                            <Pencil />
                            Edit
                          </button>
                          <button
                            onClick={() => {
                              if (
                                confirm("Delete this message for both people?")
                              )
                                submit(m.id);
                            }}
                          >
                            <Trash2 />
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </article>
              </div>
            </div>
          );
        })}
      </div>
      {restricted ? (
        <div className="block-notice">
          {person.blocked ? (
            <>
              You blocked this account.{" "}
              <button onClick={() => details.current?.showModal()}>
                Unblock
              </button>
            </>
          ) : (
            "Messaging unavailable"
          )}
        </div>
      ) : (
        <div className="composer">
          {action && (
            <div className="context">
              <strong>{action.mode}</strong>
              <span>{focus?.deleted ? "Message deleted" : focus?.content}</span>
              <button
                aria-label="Cancel"
                onClick={() => {
                  if (action.mode === "Edit") setDraft("");
                  setAction(undefined);
                }}
              >
                <X />
              </button>
            </div>
          )}
          {emojis && (
            <div className="emoji">
              {[
                "🙂",
                "😂",
                "😍",
                "🥳",
                "❤️",
                "🔥",
                "👍",
                "👏",
                "🙏",
                "✨",
                "🤔",
                "👋",
              ].map((e) => (
                <button
                  key={e}
                  onClick={() => {
                    setDraft((draft + e).slice(0, 4000));
                    setEmojis(false);
                    input.current?.focus();
                  }}
                >
                  {e}
                </button>
              ))}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <button
              type="button"
              aria-label="Emoji"
              onClick={() => setEmojis(!emojis)}
            >
              <Smile />
            </button>
            <textarea
              ref={input}
              rows={1}
              maxLength={4000}
              placeholder="Type a message"
              readOnly={sending}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  !e.shiftKey &&
                  !e.nativeEvent.isComposing
                ) {
                  e.preventDefault();
                  submit();
                }
              }}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                socket.volatile.emit("typing", !!e.target.value);
              }}
            />
            <button
              aria-label="Send"
              disabled={!connected || !draft.trim() || sending}
            >
              {action?.mode === "Edit" ? <Check /> : <SendHorizontal />}
            </button>
          </form>
        </div>
      )}
    </section>
  );
}

function FindMessages({
  peer,
  socket,
  close,
}: {
  peer: number;
  socket: Socket;
  close: () => void;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<History>();
  const [failed, setFailed] = useState(false);
  const term = query.trim();
  useEffect(() => {
    let active = true,
      version = 0;
    async function refresh(id = peer) {
      if (!term || id !== peer) return;
      const request = ++version;
      try {
        const data = await get<History>(
          "messages/" + peer + "?search=" + encodeURIComponent(term),
        );
        if (active && version === request) {
          setResults(data);
          setFailed(false);
        }
      } catch {
        if (active && version === request) setFailed(true);
      }
    }
    const timer = setTimeout(refresh, 240);
    socket.on("changed", refresh);
    socket.on("connect", refresh);
    return () => {
      active = false;
      clearTimeout(timer);
      socket.off("changed", refresh);
      socket.off("connect", refresh);
    };
  }, [term, peer, socket]);
  return (
    <section className="find-panel" aria-label="Message search">
      <label className="search">
        <Search size={18} />
        <input
          autoFocus
          maxLength={200}
          placeholder="Search this conversation"
          value={query}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
          onChange={(e) => {
            if (e.target.value.trim() !== term) {
              setResults(undefined);
              setFailed(false);
            }
            setQuery(e.target.value);
          }}
        />
        <button aria-label="Close search" onClick={close}>
          <X size={18} />
        </button>
      </label>
      {term &&
        (failed ? (
          <p>Search unavailable</p>
        ) : !results ? (
          <p>Searching…</p>
        ) : !results.messages.length ? (
          <p>No matching messages</p>
        ) : (
          <>
            {results.more && <p>Showing the latest 50 matches</p>}
            {results.messages
              .slice()
              .reverse()
              .map((m) => (
                <div key={m.id}>
                  <small>
                    {day(m.time)} · {clock(m.time)}
                  </small>
                  <p>{m.content}</p>
                </div>
              ))}
          </>
        ))}
    </section>
  );
}
