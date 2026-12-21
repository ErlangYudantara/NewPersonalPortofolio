import { useState } from "react";
import MessageItem from "./MessageItem.jsx";
import MessageForm from "./MessageForm.jsx";

export default function Thread({ thread, identity, actions }) {
  const [replyingTo, setReplyingTo] = useState(null);
  const { replies } = thread;

  return (
    <li className="py-5">
      <MessageItem
        message={thread}
        identity={identity}
        hasReplies={replies.length > 0}
        onReply={setReplyingTo}
        onEdit={actions.edit}
        onDelete={actions.remove}
      />

      {(replies.length > 0 || replyingTo) && (
        <div className="ml-4 mt-4 space-y-5 border-l border-line pl-4 md:ml-5 md:pl-5">
          {replies.map((reply) => (
            <MessageItem
              key={reply.id}
              message={reply}
              identity={identity}
              onReply={setReplyingTo}
              onEdit={actions.edit}
              onDelete={actions.remove}
            />
          ))}

          {replyingTo && (
            <div>
              <p className="mb-2 text-xs text-muted">Replying to {replyingTo.author_name}</p>
              <MessageForm
                mode="reply"
                identity={identity}
                onSubmit={async ({ name, body }) => {
                  await actions.send({ name, body, parentId: thread.id });
                  setReplyingTo(null);
                }}
                onCancel={() => setReplyingTo(null)}
              />
            </div>
          )}
        </div>
      )}
    </li>
  );
}