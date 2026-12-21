import { useId, useState } from "react";
import { LIMITS } from "../../lib/messagesapi.js";

const NAME_KEY = "contact-name";

const loadName = () => {
  try {
    return localStorage.getItem(NAME_KEY) ?? "";
  } catch {
    return "";
  }
};
const saveName = (value) => {
  try {
    localStorage.setItem(NAME_KEY, value);
  } catch {
    /* abaikan */
  }
};

const field =
  "w-full rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-fg placeholder:text-faint focus-visible:outline-2 focus-visible:outline-accent";

const COPY = {
  new: {
    submit: "Send message",
    busy: "Sending…",
    error: "Couldn't send your message. Please try again.",
    rows: 4,
    placeholder: "Write a message for me…",
  },
  reply: {
    submit: "Send reply",
    busy: "Sending…",
    error: "Couldn't send your reply. Please try again.",
    rows: 3,
    placeholder: "Write a reply…",
  },
  edit: {
    submit: "Save changes",
    busy: "Saving…",
    error: "Couldn't save your changes. Please try again.",
    rows: 3,
    placeholder: "Edit your message…",
  },
};

export default function MessageForm({ mode = "new", identity, initialBody = "", onSubmit, onCancel }) {
  const uid = useId();
  const copy = COPY[mode];
  const [name, setName] = useState(loadName);
  const [body, setBody] = useState(initialBody);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const showName = mode !== "edit" && !identity.isOwner;
  const trimmed = body.trim();
  const changed = mode !== "edit" || trimmed !== initialBody.trim();
  const canSubmit = trimmed.length > 0 && (!showName || name.trim().length > 0) && changed && !busy;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;

    // Kolom jebakan: manusia tidak melihatnya, bot biasanya mengisinya
    if (e.currentTarget.elements.website?.value) {
      setBody("");
      return;
    }

    setBusy(true);
    setError("");
    try {
      if (showName) saveName(name.trim());
      await onSubmit({ name: name.trim(), body: trimmed });
      if (mode === "new") setBody("");
    } catch {
      setError(copy.error);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-3">
      {showName && (
        <div>
          <label htmlFor={`${uid}-name`} className="sr-only">
            Your name
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            data-first-field=""
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={LIMITS.name}
            autoComplete="name"
            placeholder="Your name"
            className={field}
          />
        </div>
      )}

      <div>
        <label htmlFor={`${uid}-body`} className="sr-only">
          Message
        </label>
        <textarea
          id={`${uid}-body`}
          name="message"
          data-first-field={showName ? undefined : ""}
          autoFocus={mode !== "new"}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          maxLength={LIMITS.body}
          rows={copy.rows}
          placeholder={copy.placeholder}
          className={`${field} resize-y`}
        />
      </div>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] size-0 opacity-0"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={!canSubmit}
            className="rounded-full bg-inverse px-6 py-2.5 text-sm font-medium text-inverse-fg transition-colors hover:bg-inverse-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busy ? copy.busy : copy.submit}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-full px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
            >
              Cancel
            </button>
          )}
        </div>
        <span className="text-xs tabular-nums text-muted">
          {body.length}/{LIMITS.body}
        </span>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}
    </form>
  );
}