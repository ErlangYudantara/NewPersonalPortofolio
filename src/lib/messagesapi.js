import { supabase } from "./supabase.js";

export const LIMITS = { name: 40, body: 1000 };

/* ---------- Supabase ---------- */
async function ensureSession() {
  const { data } = await supabase.auth.getSession();
  if (data.session) return data.session;
  // Login anonim hanya dibuat saat pengunjung pertama kali mengirim pesan
  const { data: anon, error } = await supabase.auth.signInAnonymously();
  if (error) throw error;
  return anon.session;
}

const remote = {
  mode: "supabase",

  async list() {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: true })
      .limit(500);
    if (error) throw error;
    return data;
  },

  async getIdentity() {
    const { data } = await supabase.auth.getSession();
    if (!data.session) return { userId: null, isOwner: false };
    const { data: owner } = await supabase.rpc("is_owner");
    return { userId: data.session.user.id, isOwner: owner === true };
  },

  async create({ name, body, parentId = null }) {
    await ensureSession();
    const { error } = await supabase
      .from("messages")
      .insert({ author_name: name || "Erlang", body, parent_id: parentId });
    if (error) throw error;
  },

  async update(id, body) {
    const { error } = await supabase.from("messages").update({ body }).eq("id", id);
    if (error) throw error;
  },

  async remove(id) {
    const { error } = await supabase.from("messages").delete().eq("id", id);
    if (error) throw error;
  },

  subscribe(cb) {
    const channel = supabase
      .channel("messages-feed")
      .on("postgres_changes", { event: "*", schema: "public", table: "messages" }, () => cb())
      .subscribe();
    // setTimeout: hindari memanggil Supabase langsung di dalam callback auth
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "INITIAL_SESSION") setTimeout(cb, 0);
    });
    return () => {
      supabase.removeChannel(channel);
      data.subscription.unsubscribe();
    };
  },

  async signInOwner(email, password) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  },

  async signOut() {
    await supabase.auth.signOut();
  },
};

/* ---------- Demo mode (tersimpan di browser ini saja) ---------- */
const LS_MSG = "contact-demo-messages";
const LS_UID = "contact-demo-uid";
const LS_OWNER = "contact-demo-owner";
const listeners = new Set();
const emit = () => listeners.forEach((cb) => cb());

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* abaikan */
  }
};

function demoUid() {
  let id = read(LS_UID, null);
  if (!id) {
    id = crypto.randomUUID();
    write(LS_UID, id);
  }
  return id;
}

const local = {
  mode: "local",

  async list() {
    return read(LS_MSG, []);
  },

  async getIdentity() {
    return { userId: demoUid(), isOwner: read(LS_OWNER, false) === true };
  },

  async create({ name, body, parentId = null }) {
    const isOwner = read(LS_OWNER, false) === true;
    const messages = read(LS_MSG, []);
    messages.push({
      id: crypto.randomUUID(),
      parent_id: parentId,
      user_id: demoUid(),
      author_name: isOwner ? "Erlang" : name,
      body,
      is_owner: isOwner,
      created_at: new Date().toISOString(),
      edited_at: null,
    });
    write(LS_MSG, messages);
    emit();
  },

  async update(id, body) {
    const messages = read(LS_MSG, []).map((m) =>
      m.id === id ? { ...m, body, edited_at: new Date().toISOString() } : m
    );
    write(LS_MSG, messages);
    emit();
  },

  async remove(id) {
    write(
      LS_MSG,
      read(LS_MSG, []).filter((m) => m.id !== id && m.parent_id !== id)
    );
    emit();
  },

  subscribe(cb) {
    listeners.add(cb);
    const onStorage = (e) => e.key === LS_MSG && cb();
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(cb);
      window.removeEventListener("storage", onStorage);
    };
  },

  async signInOwner() {
    write(LS_OWNER, true);
    emit();
  },

  async signOut() {
    write(LS_OWNER, false);
    emit();
  },
};

export const api = supabase ? remote : local;