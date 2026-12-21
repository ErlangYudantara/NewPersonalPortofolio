import { useState } from "react";
import { CornerDownRight, Pencil, Trash2 } from "lucide-react";
import MessageForm from "./MessageForm.jsx";
import { timeAgo } from "../../lib/time.js";

const actionBtn =
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:bg-surface hover:text-fg focus-visible:outline-2 focus-visible:outline-accent";

export default function MessageItem({ message, identity, hasReplies = false, onReply, onEdit, onDelete }) {
  const { id, author_name, body, is_owner, created_at, edited_at, user_id } = message;
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const mine = Boolean(identity.userId) && user_id === identity.userId;
  const canDelete = mine || identity.isOwner;

  async function handleDelete() {
    setBusy(true);
    setError("");
    try {
      await onDelete(id);
    } catch {
      setError("Couldn't delete the message. Please try again.");
      setBusy(false);
    }
  }

  return (
    <article className="flex gap-3">
      <span
        aria-hidden="true"
        className={`mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
          is_owner ? "bg-gradient-to-br from-violet-500 to-cyan-400 text-white" : "bg-surface-hover text-fg"
        }`}
      >
        {author_name.charAt(0).toUpperCase()}
      </span>

      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <h3 className="font-semibold">{author_name}</h3>
          {is_owner && (
            <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-medium text-accent">
              Owner
            </span>
          )}
          {mine && !is_owner && (
            <span className="rounded-full bg-surface-hover px-2 py-0.5 text-[11px] font-medium text-muted">
              You
            </span>
          )}
          <time
            dateTime={created_at}
            title={new Date(created_at).toLocaleString("en-US")}
            className="text-xs text-muted"
          >
            {timeAgo(created_at)}
          </time>
          {edited_at && <span className="text-xs text-muted">(edited)</span>}
        </header>

        {editing ? (
          <div className="mt-3">
            <MessageForm
              mode="edit"
              identity={identity}
              initialBody={body}
              onSubmit={async ({ body: next }) => {
                await onEdit(id, next);
                setEditing(false);
              }}
              onCancel={() => setEditing(false)}
            />
          </div>
        ) : (
          <>
            <p className="mt-1.5 whitespace-pre-wrap break-words text-sm leading-relaxed text-fg">{body}</p>

            <div className="-ml-2.5 mt-2 flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => onReply(message)}
                aria-label={`Reply to ${author_name}`}
                className={actionBtn}
              >
                <CornerDownRight size={13} aria-hidden="true" />
                Reply
              </button>
              {mine && (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  aria-label="Edit your message"
                  className={actionBtn}
                >
                  <Pencil size={13} aria-hidden="true" />
                  Edit
                </button>
              )}
              {canDelete && !confirming && (
                <button
                  type="button"
                  onClick={() => setConfirming(true)}
                  aria-label={`Delete message from ${author_name}`}
                  className={`${actionBtn} hover:!text-red-500`}
                >
                  <Trash2 size={13} aria-hidden="true" />
                  Delete
                </button>
              )}
            </div>

            {confirming && (
              <div className="mt-2 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-2 text-xs">
                <span>{hasReplies ? "Delete this message and its replies?" : "Delete this message?"}</span>
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={busy}
                  className="rounded-full bg-red-500 px-3 py-1 font-medium text-white transition-colors hover:bg-red-600 disabled:opacity-50"
                >
                  {busy ? "Deleting…" : "Delete"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  disabled={busy}
                  className="rounded-full px-3 py-1 font-medium text-muted hover:text-fg"
                >
                  Cancel
                </button>
              </div>
            )}

            {error && (
              <p role="alert" className="mt-2 text-xs text-red-500">
                {error}
              </p>
            )}
          </>
        )}
      </div>
    </article>
  );
}