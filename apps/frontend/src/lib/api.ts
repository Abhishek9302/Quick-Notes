const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

async function fetchJson(input: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${input}`, init);
  if (!res.ok) {
    const text = await res.text().catch(() => "Unknown error");
    throw new Error(text);
  }
  if (res.status === 204) return null;
  return res.json();
}

export function getNotes() {
  return fetchJson("/api/notes");
}

export function createNote({ title, body }: { title: string; body: string }) {
  return fetchJson("/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body }),
  });
}

export function deleteNote(id: string) {
  return fetchJson(`/api/notes/${id}`, { method: "DELETE" });
}
