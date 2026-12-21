import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../lib/messagesapi.js";

export default function useMessages() {
  const [messages, setMessages] = useState([]);
  const [identity, setIdentity] = useState({ userId: null, isOwner: false });
  const [status, setStatus] = useState("loading"); // loading | ready | error

  const refresh = useCallback(async () => {
    try {
      const [list, who] = await Promise.all([api.list(), api.getIdentity()]);
      setMessages(list);
      setIdentity(who);
      setStatus("ready");
    } catch {
      setStatus((s) => (s === "ready" ? s : "error"));
    }
  }, []);

  useEffect(() => {
    refresh();
    return api.subscribe(refresh);
  }, [refresh]);

  // Pesan utama terbaru di atas; balasan diurutkan dari yang terlama
  const threads = useMemo(() => {
    const byParent = {};
    const roots = [];
    for (const m of messages) {
      if (m.parent_id) (byParent[m.parent_id] ||= []).push(m);
      else roots.push(m);
    }
    return roots.reverse().map((r) => ({ ...r, replies: byParent[r.id] ?? [] }));
  }, [messages]);

  const actions = useMemo(
    () => ({
      send: async (payload) => {
        await api.create(payload);
        await refresh();
      },
      edit: async (id, body) => {
        await api.update(id, body);
        await refresh();
      },
      remove: async (id) => {
        await api.remove(id);
        await refresh();
      },
      login: async (email, password) => {
        await api.signInOwner(email, password);
        await refresh();
      },
      logout: async () => {
        await api.signOut();
        await refresh();
      },
    }),
    [refresh]
  );

  const retry = useCallback(() => {
    setStatus("loading");
    refresh();
  }, [refresh]);

  return { threads, total: messages.length, identity, status, mode: api.mode, actions, retry };
}