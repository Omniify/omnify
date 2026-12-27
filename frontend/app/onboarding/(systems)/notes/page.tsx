"use client";
import { OmnifyLoader } from "@/components/ui/omnify-loader";
import { useState, useEffect, useRef, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  Archive,
  ArchiveRestore,
  ArrowDown,
  ArrowUp,
  Bell,
  Check,
  CheckSquare,
  Copy,
  Download,
  FileText,
  Grid2X2,
  LayoutList,
  Lightbulb,
  Pin,
  Plus,
  RotateCcw,
  Search,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { BACKENDAPI } from "@/types/url";
import { useWorkspace } from "@/components/workspace";
import {
  blank,
  colors,
  templates,
  markdown,
  matches,
  type Note,
} from "@/lib/notes";
import "./notes.css";

async function api(path = "", method = "GET", data?: unknown) {
  const res = await fetch(BACKENDAPI + "/api/v1/notes" + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + localStorage.getItem("user_token"),
    },
    body: data ? JSON.stringify(data) : undefined,
    cache: "no-store",
  });
  if (res.status === 401) {
    localStorage.removeItem("user_token");
    location.replace("/login");
    throw Error("Sign in again");
  }
  const value = await res.json();
  if (!res.ok)
    throw Object.assign(Error(value.message || "Could not save"), {
      status: res.status,
    });
  return value;
}
function download(note: Note) {
  const url = URL.createObjectURL(
    new Blob([markdown(note)], { type: "text/markdown;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download =
    (note.title || "note").replace(/[^\p{L}\p{N} -]/gu, "").slice(0, 80) +
    ".md";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export default function Notes() {
  const { user } = useWorkspace();
  const params = useSearchParams();
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true),
    [failed, setFailed] = useState(false);
  const [view, setView] = useState("active"),
    [label, setLabel] = useState(""),
    [q, setQ] = useState(""),
    [list, setList] = useState(false),
    [sort, setSort] = useState("updated");
  const [editing, setEditing] = useState<Note>();
  const [recovery, setRecovery] = useState<Note>();
  const [busy, setBusy] = useState(false);
  const [clock, setClock] = useState(() => Date.now());
  const draftKey = "omnify-note-draft:" + user.id;
  const newRequest = useRef(false);
  const load = useCallback(async () => {
    try {
      let all: Note[] = [],
        next: string | null = null;
      do {
        const data = await api(next ? "?cursor=" + next : "");
        all = all.concat(data.notes);
        next = data.next;
      } while (next);
      setNotes(all);
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    const initialLoad = setTimeout(() => {
      load();
      try {
        const saved = JSON.parse(localStorage.getItem(draftKey) || "null");
        if (saved?.id) setRecovery(saved);
      } catch {}
    }, 0);
    const onFocus = () => {
      load();
      setClock(Date.now());
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === "omnify-notes-update:" + user.id) load();
    };
    window.addEventListener("focus", onFocus);
    window.addEventListener("storage", onStorage);
    const interval = setInterval(() => setClock(Date.now()), 60000);
    return () => {
      clearTimeout(initialLoad);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("storage", onStorage);
      clearInterval(interval);
    };
  }, [load, draftKey, user.id]);
  useEffect(() => {
    if (
      params.get("new") === "1" &&
      !newRequest.current &&
      !loading &&
      !recovery
    ) {
      newRequest.current = true;
      const frame = requestAnimationFrame(() => setEditing(blank()));
      return () => cancelAnimationFrame(frame);
    }
  }, [params, loading, recovery]);
  function update(n: Note) {
    setNotes((old) => [n, ...old.filter((a) => a.id !== n.id)]);
    localStorage.setItem("omnify-notes-update:" + user.id, JSON.stringify(n));
  }
  async function action(note: Note, change: Partial<Note> | "delete" | "copy") {
    if (busy) return;
    setBusy(true);
    try {
      if (change === "delete") {
        if (!confirm("Permanently delete this note? This cannot be undone."))
          return;
        await api("/" + note.id, "DELETE", { version: note.version });
        setNotes((old) => old.filter((n) => n.id !== note.id));
      } else if (change === "copy") {
        update(
          await api("", "POST", {
            ...note,
            id: crypto.randomUUID(),
            title: (note.title || "Untitled") + " (copy)",
            state: "active",
            pinned: false,
          }),
        );
      } else update(await api("/" + note.id, "PUT", { ...note, ...change }));
      localStorage.setItem(
        "omnify-notes-update:" + user.id,
        JSON.stringify([note.id, note.version, change]),
      );
    } catch (e) {
      toast.error((e as Error).message);
      await load();
    } finally {
      setBusy(false);
    }
  }
  const labels = [
    ...new Set(
      notes.filter((n) => n.state !== "trash").flatMap((n) => n.labels),
    ),
  ].sort();
  const shown = notes
    .filter(
      (n) =>
        (view === "due"
          ? n.state === "active" && n.due && Date.parse(n.due) <= clock
          : n.state === view) &&
        (!label || n.labels.includes(label)) &&
        matches(n, q),
    )
    .sort(
      (a, b) =>
        Number(b.pinned) - Number(a.pinned) ||
        (sort === "title"
          ? a.title.localeCompare(b.title)
          : Date.parse(b.updated_at) - Date.parse(a.updated_at)),
    );
  const due = notes.filter(
    (n) => n.state === "active" && n.due && Date.parse(n.due) <= clock,
  ).length;
  return (
    <div className="notes-app">
      <div className="nt-heading">
        <div>
          <span className="nt-eyebrow">YOUR PERSONAL SPACE</span>
          <h1>
            <Lightbulb />
            Notes
          </h1>
          <p>Capture a thought. Make room for the next one.</p>
        </div>
        <button
          className="nt-primary"
          onClick={() => setEditing(blank())}
          disabled={!!recovery}
        >
          <Plus size={18} />
          New note
        </button>
      </div>
      {recovery && (
        <div className="nt-banner">
          <span>
            Unsaved draft on this device · {recovery.title || "Untitled"}
          </span>
          <button
            onClick={() => {
              setEditing(recovery);
              setRecovery(undefined);
            }}
          >
            Recover
          </button>
          <button
            onClick={() => {
              if (confirm("Discard this unsaved draft?")) {
                localStorage.removeItem(draftKey);
                setRecovery(undefined);
              }
            }}
          >
            Discard
          </button>
        </div>
      )}
      <div className="nt-tools">
        <label className="nt-search">
          <Search size={18} />
          <input
            placeholder="Search your notes, lists and labels"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          {q && (
            <button aria-label="Clear search" onClick={() => setQ("")}>
              <X size={17} />
            </button>
          )}
        </label>
        <select
          aria-label="Sort notes"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="updated">Last edited</option>
          <option value="title">Title A–Z</option>
        </select>
        <button
          aria-label={list ? "Grid view" : "List view"}
          onClick={() => setList(!list)}
        >
          {list ? <Grid2X2 /> : <LayoutList />}
        </button>
      </div>
      <div className="nt-tabs">
        {[
          ["active", "Notes", Lightbulb],
          ["due", "Due now", Bell],
          ["archived", "Archive", Archive],
          ["trash", "Trash", Trash2],
        ].map(([id, title, Icon]) => {
          const I = Icon as typeof Lightbulb;
          return (
            <button
              key={id as string}
              aria-pressed={view === id}
              onClick={() => setView(id as string)}
            >
              <I size={17} />
              {title as string}
              {id === "due" && due > 0 && <b>{due}</b>}
            </button>
          );
        })}
        <select
          aria-label="Filter by label"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        >
          <option value="">All labels</option>
          {labels.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>
      {view === "active" && !q && !label && (
        <div className="nt-capture">
          <button disabled={!!recovery} onClick={() => setEditing(blank())}>
            <FileText size={20} />
            Take a note…
          </button>
          <button
            aria-label="New checklist"
            disabled={!!recovery}
            onClick={() =>
              setEditing({
                ...blank(),
                kind: "checklist",
                items: [{ text: "", done: false }],
              })
            }
          >
            <CheckSquare size={21} />
          </button>
        </div>
      )}
      {loading ? (
        <OmnifyLoader variant="inline" label="Loading notes" />
      ) : failed ? (
        <div className="nt-empty">
          <p>Couldn’t refresh your notes.</p>
          <button onClick={load}>Try again</button>
        </div>
      ) : !shown.length ? (
        <div className="nt-empty">
          <Lightbulb size={44} />
          <h2>
            {q || label
              ? "No matching notes"
              : view === "trash"
                ? "Trash is empty"
                : view === "archived"
                  ? "No archived notes"
                  : view === "due"
                    ? "Nothing due right now"
                    : "A little space for big ideas"}
          </h2>
          <p>
            {view === "active"
              ? "Add a note, make a checklist, or start with a template."
              : view === "due"
                ? "Due dates are shown here while you use Omnify."
                : "Your notes will appear here."}
          </p>
          {view === "active" && !q && !label && (
            <div className="nt-templates">
              {templates.slice(1).map((t) => (
                <button
                  key={t.name}
                  disabled={!!recovery}
                  onClick={() =>
                    setEditing({ ...blank(), title: t.title, body: t.body })
                  }
                >
                  <Plus size={15} />
                  {t.name}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          {view === "trash" && (
            <p className="nt-muted">
              Notes stay in Trash until you restore or permanently delete them.
            </p>
          )}
          <div className={"nt-grid " + (list ? "nt-list" : "")}>
            {shown.map((n) => (
              <article
                key={n.id}
                style={{ background: colors[n.color as keyof typeof colors] }}
                className="nt-card"
              >
                <div className="nt-card-top">
                  <button
                    className="nt-open"
                    disabled={!!recovery}
                    onClick={() => setEditing(n)}
                    aria-label={"Edit " + (n.title || "Untitled")}
                  >
                    <h2>{n.title || "Untitled"}</h2>
                  </button>
                  {n.state !== "trash" && (
                    <button
                      aria-label={n.pinned ? "Unpin note" : "Pin note"}
                      aria-pressed={n.pinned}
                      disabled={busy}
                      onClick={() => action(n, { pinned: !n.pinned })}
                    >
                      <Pin
                        size={18}
                        fill={n.pinned ? "currentColor" : "none"}
                      />
                    </button>
                  )}
                </div>
                {n.body && (
                  <button
                    className="nt-preview"
                    disabled={!!recovery}
                    onClick={() => setEditing(n)}
                  >
                    {n.body.slice(0, 380)}
                    {n.body.length > 380 ? "…" : ""}
                  </button>
                )}
                {n.kind === "checklist" && (
                  <div className="nt-items">
                    {n.items.slice(0, 6).map((item, i) => (
                      <label key={i}>
                        <input
                          type="checkbox"
                          checked={item.done}
                          disabled={busy || n.state === "trash"}
                          onChange={() =>
                            action(n, {
                              items: n.items.map((a, j) =>
                                i === j ? { ...a, done: !a.done } : a,
                              ),
                            })
                          }
                        />
                        <span className={item.done ? "nt-done" : ""}>
                          {item.text || "Empty item"}
                        </span>
                      </label>
                    ))}
                    <small>
                      {n.items.filter((i) => i.done).length} / {n.items.length}{" "}
                      completed
                    </small>
                  </div>
                )}
                <div className="nt-chips">
                  {n.labels.map((l) => (
                    <button key={l} onClick={() => setLabel(l)}>
                      <Tag size={11} />
                      {l}
                    </button>
                  ))}
                  {n.due && (
                    <span
                      className={Date.parse(n.due) <= clock ? "nt-due" : ""}
                    >
                      <Bell size={12} />
                      {new Date(n.due).toLocaleString([], {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  )}
                </div>
                <footer>
                  <small>
                    {new Date(n.updated_at).toLocaleDateString([], {
                      month: "short",
                      day: "numeric",
                    })}
                  </small>
                  <div>
                    {n.state === "trash" ? (
                      <>
                        <button
                          title="Restore note"
                          aria-label="Restore note"
                          disabled={busy}
                          onClick={() => action(n, { state: "active" })}
                        >
                          <RotateCcw size={17} />
                        </button>
                        <button
                          title="Delete permanently"
                          aria-label="Delete permanently"
                          disabled={busy}
                          onClick={() => action(n, "delete")}
                        >
                          <Trash2 size={17} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          title={
                            n.state === "archived"
                              ? "Unarchive"
                              : "Archive note"
                          }
                          aria-label={
                            n.state === "archived"
                              ? "Unarchive"
                              : "Archive note"
                          }
                          disabled={busy}
                          onClick={() =>
                            action(n, {
                              state:
                                n.state === "archived" ? "active" : "archived",
                            })
                          }
                        >
                          {n.state === "archived" ? (
                            <ArchiveRestore size={17} />
                          ) : (
                            <Archive size={17} />
                          )}
                        </button>
                        <button
                          title="Duplicate note"
                          aria-label="Duplicate note"
                          disabled={busy}
                          onClick={() => action(n, "copy")}
                        >
                          <Copy size={17} />
                        </button>
                        <button
                          title="Export Markdown"
                          aria-label="Export Markdown"
                          onClick={() => download(n)}
                        >
                          <Download size={17} />
                        </button>
                        <button
                          title="Move to trash"
                          aria-label="Move to trash"
                          disabled={busy}
                          onClick={() => action(n, { state: "trash" })}
                        >
                          <Trash2 size={17} />
                        </button>
                      </>
                    )}
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </>
      )}
      {editing && (
        <Editor
          initial={editing}
          draftKey={draftKey}
          onSaved={update}
          close={() => {
            setEditing(undefined);
            load();
          }}
        />
      )}
    </div>
  );
}
function Editor({
  initial,
  draftKey,
  onSaved,
  close,
}: {
  initial: Note;
  draftKey: string;
  onSaved: (n: Note) => void;
  close: () => void;
}) {
  const [note, setNote] = useState(initial);
  const [status, setStatus] = useState(""),
    [problem, setProblem] = useState(""),
    [conflict, setConflict] = useState(false),
    [label, setLabel] = useState("");
  const current = useRef(initial),
    saved = useRef(initial),
    saving = useRef(false),
    dirty = useRef(false),
    timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const dlg = useRef<HTMLDialogElement>(null);
  const onSave = useRef(onSaved);
  useEffect(() => {
    onSave.current = onSaved;
  }, [onSaved]);
  const persist = useCallback(
    async function save() {
      if (saving.current || !dirty.current) return false;
      const snapshot = current.current;
      saving.current = true;
      setStatus("Saving…");
      try {
        const value: Note = await api(
          snapshot.version ? "/" + snapshot.id : "",
          snapshot.version ? "PUT" : "POST",
          snapshot,
        );
        if (!snapshot.version) {
        const comparable=(n:Note)=>JSON.stringify([n.title,n.body,n.kind,n.items.map(i=>[i.text,i.done]),n.labels,n.color,n.pinned,n.state,n.due?Date.parse(n.due):null]);
        if(comparable(value)!==comparable(snapshot))
          throw Object.assign(Error("This draft already exists with different changes. Save your draft as a new copy."),{status:409});
      }
      const same = current.current === snapshot;
        saved.current = value;
        current.current = same
          ? value
          : { ...current.current, version: value.version };
        setNote(current.current);
        dirty.current = !same;
        if (same) {
          localStorage.removeItem(draftKey);
          setStatus("Saved");
          setProblem("");
        } else {
          localStorage.setItem(draftKey, JSON.stringify(current.current));
          timer.current = setTimeout(() => save(), 1000);
        }
        onSave.current(value);
        return same;
      } catch (e) {
        setStatus("Not saved");
        setProblem((e as Error).message);
        if ((e as { status?: number }).status === 409) setConflict(true);
        return false;
      } finally {
        saving.current = false;
      }
    },
    [draftKey],
  );
  function change(update: Partial<Note>) {
    const next = { ...current.current, ...update };
    current.current = next;
    setNote(next);
    dirty.current = true;
    setStatus("Unsaved");
    try {
      localStorage.setItem(draftKey, JSON.stringify(next));
    } catch {
      setProblem(
        "Device storage is full. Keep this window open until your note is saved.",
      );
    }
    clearTimeout(timer.current);
    if (!conflict) timer.current = setTimeout(() => persist(), 1000);
  }
  useEffect(() => {
    dlg.current?.showModal();
    // A recovered draft may contain changes that never reached the server.
    if (localStorage.getItem(draftKey)) {
      dirty.current = true;
      timer.current = setTimeout(() => persist(), 1000);
    }
    const before = (e: BeforeUnloadEvent) => {
      if (dirty.current) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", before);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener("beforeunload", before);
    };
  }, [draftKey, persist]);
  async function finish() {
    clearTimeout(timer.current);
    if (saving.current) {
      setProblem("Wait for the current save to finish.");
      return;
    }
    if (!dirty.current || (await persist())) close();
  }
  const due = note.due
    ? new Date(
        Date.parse(note.due) - new Date(note.due).getTimezoneOffset() * 60000,
      )
        .toISOString()
        .slice(0, 16)
    : "";
  return (
    <dialog
      ref={dlg}
      className="nt-editor"
      onCancel={(e) => {
        e.preventDefault();
        finish();
      }}
      aria-label="Note editor"
      style={{ background: colors[note.color as keyof typeof colors] }}
    >
      <header>
        <span>
          <Lightbulb size={18} />
          {note.version ? "Edit note" : "New note"}
        </span>
        <span role="status">{status || "Ready"}</span>
        <button aria-label="Close editor" onClick={finish}>
          <X />
        </button>
      </header>
      <input
        aria-label="Note title"
        className="nt-title-input"
        placeholder="Title"
        maxLength={180}
        value={note.title}
        onChange={(e) => change({ title: e.target.value })}
      />
      <div className="nt-editor-scroll">
        {!note.version && !note.title && !note.body && (
          <select
            aria-label="Note template"
            onChange={(e) => {
              const t = templates[Number(e.target.value)];
              change({ title: t.title, body: t.body });
            }}
          >
            {templates.map((t, i) => (
              <option key={t.name} value={i}>
                {t.name}
              </option>
            ))}
          </select>
        )}
        <textarea
          aria-label="Note text"
          placeholder="Take a note…"
          maxLength={12000}
          value={note.body}
          onChange={(e) => change({ body: e.target.value })}
        />
        {note.kind === "checklist" && (
          <div className="nt-edit-items">
            {note.items.map((item, i) => (
              <div key={i}>
                <input
                  aria-label={"Complete item " + (i + 1)}
                  type="checkbox"
                  checked={item.done}
                  onChange={() =>
                    change({
                      items: note.items.map((a, j) =>
                        i === j ? { ...a, done: !a.done } : a,
                      ),
                    })
                  }
                />
                <input
                  aria-label={"Item " + (i + 1)}
                  className={item.done ? "nt-done" : ""}
                  placeholder="List item"
                  maxLength={300}
                  value={item.text}
                  onChange={(e) =>
                    change({
                      items: note.items.map((a, j) =>
                        i === j ? { ...a, text: e.target.value } : a,
                      ),
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && note.items.length < 100) {
                      e.preventDefault();
                      change({
                        items: [...note.items, { text: "", done: false }],
                      });
                    }
                  }}
                />
                <button
                  aria-label={"Move item " + (i + 1) + " up"}
                  disabled={!i}
                  onClick={() => {
                    const items = [...note.items];
                    [items[i - 1], items[i]] = [items[i], items[i - 1]];
                    change({ items });
                  }}
                >
                  <ArrowUp size={15} />
                </button>
                <button
                  aria-label={"Move item " + (i + 1) + " down"}
                  disabled={i === note.items.length - 1}
                  onClick={() => {
                    const items = [...note.items];
                    [items[i + 1], items[i]] = [items[i], items[i + 1]];
                    change({ items });
                  }}
                >
                  <ArrowDown size={15} />
                </button>
                <button
                  aria-label={"Remove item " + (i + 1)}
                  onClick={() =>
                    change({ items: note.items.filter((_, j) => i !== j) })
                  }
                >
                  <X size={16} />
                </button>
              </div>
            ))}
            <button
              disabled={note.items.length >= 100}
              onClick={() =>
                change({ items: [...note.items, { text: "", done: false }] })
              }
            >
              <Plus size={16} />
              Add item
            </button>
          </div>
        )}
        <div className="nt-editor-options">
          <label>
            Type
            <select
              aria-label="Note type"
              value={note.kind}
              onChange={(e) => change({ kind: e.target.value as Note["kind"] })}
            >
              <option value="text">Text note</option>
              <option value="checklist">Checklist</option>
            </select>
          </label>
          <label>
            Due date
            <input
              aria-label="Due date"
              type="datetime-local"
              value={due}
              onChange={(e) =>
                change({
                  due: e.target.value
                    ? new Date(e.target.value).toISOString()
                    : null,
                })
              }
            />
          </label>
          <button onClick={() => change({ due: null })} disabled={!note.due}>
            Clear date
          </button>
        </div>
        <small className="nt-muted">
          Due dates appear in Notes while you use Omnify. No email or push
          notifications.
        </small>
        <div className="nt-palette">
          {Object.entries(colors).map(([name, color]) => (
            <button
              key={name}
              aria-label={name + " color"}
              aria-pressed={note.color === name}
              style={{ background: color }}
              onClick={() => change({ color: name })}
            >
              {note.color === name && <Check size={16} />}
            </button>
          ))}
        </div>
        <form
          className="nt-label-input"
          onSubmit={(e) => {
            e.preventDefault();
            const next = label.trim();
            if (next && note.labels.length < 8 && !note.labels.includes(next)) {
              change({ labels: [...note.labels, next] });
              setLabel("");
            }
          }}
        >
          <Tag size={16} />
          <input
            aria-label="Add label"
            placeholder="Add a label"
            maxLength={30}
            value={label}
            onChange={(e) => setLabel(e.target.value)}
          />
          <button disabled={!label.trim() || note.labels.length >= 8}>
            Add
          </button>
        </form>
        <div className="nt-chips">
          {note.labels.map((l) => (
            <button
              key={l}
              onClick={() =>
                change({ labels: note.labels.filter((a) => a !== l) })
              }
            >
              {l}
              <X size={12} />
            </button>
          ))}
        </div>
        {problem && (
          <div role="alert" className="nt-error">
            <p>{problem}</p>
            <button
              onClick={() => persist()}
              disabled={status === "Saving…" || conflict}
            >
              Retry save
            </button>
            {conflict && (
              <button
                onClick={() => {
                  setConflict(false);
                  change({
                    id: crypto.randomUUID(),
                    version: 0,
                    state: "active",
                  });
                }}
              >
                Keep as a new copy
              </button>
            )}
            <button onClick={() => download(note)}>Export draft</button>
            <button
              onClick={() => {
                if (confirm("Discard unsaved changes?")) {
                  localStorage.removeItem(draftKey);
                  dirty.current = false;
                  close();
                }
              }}
            >
              Discard changes
            </button>
          </div>
        )}
      </div>
      <footer>
        <button
          aria-label={note.pinned ? "Unpin note" : "Pin note"}
          aria-pressed={note.pinned}
          onClick={() => change({ pinned: !note.pinned })}
        >
          <Pin size={17} />
          Pin
        </button>
        <small>{note.body.length} / 12,000</small>
        <button className="nt-primary" onClick={finish}>
          Done
        </button>
      </footer>
    </dialog>
  );
}
