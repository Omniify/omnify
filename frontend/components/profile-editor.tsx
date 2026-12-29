"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Copy, ShieldBan } from "lucide-react";
import { toast } from "sonner";
import { useWorkspace } from "./workspace";
import { Avatar } from "./avatar";
import type { Contact } from "@/lib/chat";
import { validHandle } from "@/lib/form-schema";
import { chatRequest } from "@/lib/translation";
import css from "./profile-editor.module.css";

async function thumbnail(file: File) {
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size > 8 * 1024 * 1024
  )
    throw Error("Choose a JPG, PNG or WebP up to 8 MB.");
  const image = await createImageBitmap(file).catch(() => {
    throw Error("This image could not be opened.");
  });
  try {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 320;
    const ctx = canvas.getContext("2d")!;
    const side = Math.min(image.width, image.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 320, 320);
    ctx.drawImage(
      image,
      (image.width - side) / 2,
      (image.height - side) / 2,
      side,
      side,
      0,
      0,
      320,
      320,
    );
    return canvas.toDataURL("image/jpeg", 0.86);
  } finally {
    image.close();
  }
}

export function ProfileEditor() {
  const { user, setUser } = useWorkspace();
  const input = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(user.name);
  const [handle, setHandle] = useState(user.handle || "");
  const [photo, setPhoto] = useState<string | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const canChoose = /^user\d+$/.test(user.handle || "");
  const dirty =
    name.trim() !== user.name || handle !== user.handle || photo !== undefined;
  async function save() {
    const custom = handle !== user.handle;
    if (custom && !validHandle(handle))
      return setError(
        "Use 3–24 letters, numbers or underscores. Start with a letter. IDs like user123 are reserved.",
      );
    setBusy(true);
    setError("");
    try {
      const next = await chatRequest<Contact>("profile", "PATCH", {
        name: name.trim(),
        handle: custom ? handle : undefined,
        photo,
      });
      setUser(next);
      setName(next.name);
      setHandle(next.handle || "");
      setPhoto(undefined);
      toast.success("Profile updated");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not update profile");
    } finally {
      setBusy(false);
    }
  }
  const current = photo === undefined ? user.photo : photo;
  return (
    <form
      className={css.editor}
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
    >
      <h2>Public profile</h2>
      <p>People on Omnify can see your name, photo and ID.</p>
      <div className={css.identity}>
        <Avatar
          className={css.preview}
          person={{ ...user, photo: current, name: name.trim() || user.name }}
        />
        <div>
          <input
            hidden
            aria-label="Profile photo"
            type="file"
            ref={input}
            accept="image/png,image/jpeg,image/webp"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (!f) return;
              setBusy(true);
              setError("");
              try {
                setPhoto(await thumbnail(f));
              } catch (e) {
                setError((e as Error).message);
              } finally {
                setBusy(false);
              }
            }}
          />
          <button
            disabled={busy}
            type="button"
            onClick={() => input.current?.click()}
          >
            <Camera size={17} />
            {current ? "Change photo" : "Upload photo"}
          </button>
          {current && (
            <button
              type="button"
              disabled={busy}
              onClick={() => setPhoto(null)}
            >
              Remove
            </button>
          )}
          <p>JPG, PNG or WebP · up to 8 MB</p>
        </div>
      </div>
      <label>
        Display name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={80}
          minLength={3}
          required
          disabled={busy}
        />
      </label>
      <label htmlFor="public-id">Omnify ID</label>
      <div className={css.handle}>
        <span>@</span>
        <input
          id="public-id"
          value={handle}
          readOnly={!canChoose}
          disabled={busy}
          maxLength={24}
          required
          autoCapitalize="none"
          spellCheck={false}
          onChange={(e) => setHandle(e.target.value.toLowerCase())}
        />
        <button
          type="button"
          aria-label="Copy Omnify ID"
          disabled={handle !== user.handle}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText("@" + handle);
              toast.success("ID copied");
            } catch {
              toast.error("Select your ID to copy it.");
            }
          }}
        >
          <Copy size={17} />
        </button>
      </div>
      <p>
        {canChoose
          ? "You can personalize this automatic ID once."
          : "Your unique chat ID stays the same when you change your name."}
      </p>
      {error && <p role="alert">{error}</p>}
      <button type="submit" className={css.save} disabled={busy || !dirty}>
        {busy ? "Working…" : "Save changes"}
      </button>
    </form>
  );
}

export function BlockedPeople() {
  const [list, setList] = useState<Contact[]>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let current = true;
    chatRequest<Contact[]>("blocks")
      .then((rows) => {
        if (current) setList(rows);
      })
      .catch(() => {
        if (current) setError("Could not load blocked accounts.");
      });
    return () => {
      current = false;
    };
  }, []);
  return (
    <div className={css.editor}>
      <h2>
        <ShieldBan size={19} />
        Blocked accounts
      </h2>
      {error && <p role="alert">{error}</p>}
      {!list && !error && <p>Loading…</p>}
      {list?.length === 0 && (
        <p>No blocked accounts. Open a chat to block someone.</p>
      )}
      {list?.map((person) => (
        <div className={css.identity} key={person.id}>
          <Avatar person={person} />
          <div className={css.details}>
            <strong>{person.name}</strong>
            <p>@{person.handle}</p>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              setError("");
              try {
                await chatRequest("blocks/" + person.id, "DELETE");
                setList(list.filter((p) => p.id !== person.id));
                toast.success("Account unblocked");
              } catch {
                setError("Could not unblock this account. Try again.");
              } finally {
                setBusy(false);
              }
            }}
          >
            Unblock
          </button>
        </div>
      ))}
    </div>
  );
}
