import { useRef } from "react";
import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import MessageForm from "./MessageForm.jsx";
import Thread from "./Thread.jsx";
import OwnerAccess from "./OwnerAccess.jsx";
import useMessages from "../../hooks/useMessages.js";
import { fadeUp } from "../animation/variants.js";

export default function ConversationCard({ formRef }) {
  const { threads, total, identity, status, mode, actions, retry } = useMessages();
  const listRef = useRef(null);

  // Setelah mengirim pesan baru, kembali ke atas tempat pesan terbaru muncul
  const send = async (payload) => {
    await actions.send(payload);
    listRef.current?.scrollTo({ top: 0 });
  };

  return (
    <motion.section
      {...fadeUp(0.05)}
      id="conversation"
      aria-labelledby="conversation-title"
      className="scroll-mt-28 rounded-[32px] border border-line bg-card/95 p-6 md:p-8"
    >
      <h2 id="conversation-title" className="flex items-center gap-3 text-2xl font-semibold">
        <MessageCircle size={22} className="text-accent" aria-hidden="true" />
        <span>
          Conversation <span className="text-accent">({total})</span>
        </span>
      </h2>

      {mode === "local" && (
        <p className="mt-4 rounded-2xl border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
          Demo mode: messages are saved in this browser only. Connect Supabase to make them
          visible to everyone.
        </p>
      )}

      <div ref={formRef} className="mt-5">
        <MessageForm mode="new" identity={identity} onSubmit={send} />
      </div>

      <div className="mt-6 border-t border-line">
        {status === "loading" && (
          <div className="space-y-4 py-6" aria-label="Loading messages">
            <div className="h-14 animate-pulse rounded-2xl bg-surface" />
            <div className="h-14 animate-pulse rounded-2xl bg-surface" />
          </div>
        )}

        {status === "error" && (
          <div role="alert" className="py-8 text-center text-sm text-muted">
            <p>Messages can't be loaded right now.</p>
            <button
              type="button"
              onClick={retry}
              className="mt-3 rounded-full border border-line bg-surface px-4 py-2 font-medium text-fg transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-accent"
            >
              Try again
            </button>
          </div>
        )}

        {status === "ready" && threads.length === 0 && (
          <p className="py-10 text-center text-sm text-muted">
            No messages yet. Be the first to say hi!
          </p>
        )}

        {status === "ready" && threads.length > 0 && (
          <div
            ref={listRef}
            data-lenis-prevent
            role="region"
            aria-label="Messages"
            tabIndex={0}
            className="max-h-[min(32rem,60vh)] overflow-y-auto overscroll-contain pr-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [scrollbar-color:var(--line)_transparent] [scrollbar-width:thin]"
          >
            <ul className="divide-y divide-line">
              {threads.map((thread) => (
                <Thread key={thread.id} thread={thread} identity={identity} actions={actions} />
              ))}
            </ul>
          </div>
        )}
      </div>

      <OwnerAccess mode={mode} identity={identity} onLogin={actions.login} onLogout={actions.logout} />
    </motion.section>
  );
}