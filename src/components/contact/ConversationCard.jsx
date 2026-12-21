import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import MessageForm from "./MessageForm.jsx";
import Thread from "./Thread.jsx";
import OwnerAccess from "./OwnerAccess.jsx";
import useMessages from "../../hooks/useMessages.js";
import { fadeUp } from "../animation/variants.js";

const PAGE_SIZE = 10;

export default function ConversationCard({ formRef }) {
  const { threads, total, identity, status, mode, actions, retry } = useMessages();
  const [visible, setVisible] = useState(PAGE_SIZE);
  const remaining = threads.length - visible;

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

      <div ref={formRef} className="mt-5">
        <MessageForm mode="new" identity={identity} onSubmit={actions.send} />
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
          <>
            <ul className="divide-y divide-line">
              {threads.slice(0, visible).map((thread) => (
                <Thread key={thread.id} thread={thread} identity={identity} actions={actions} />
              ))}
            </ul>
            {remaining > 0 && (
              <div className="pt-4 text-center">
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + PAGE_SIZE)}
                  className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-accent"
                >
                  Show more messages ({remaining} left)
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <OwnerAccess mode={mode} identity={identity} onLogin={actions.login} onLogout={actions.logout} />
    </motion.section>
  );
}