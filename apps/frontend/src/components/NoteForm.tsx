"use client";

import { useState } from "react";
import { createNote } from "@/lib/api";

export default function NoteForm({ onCreated }: { onCreated: () => void }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    setSaving(true);
    try {
      await createNote({ title: title.trim(), body: body.trim() });
      setTitle("");
      setBody("");
      onCreated();
    } catch (err) {
      alert("Failed to create note");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="border rounded px-3 py-2"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Body"
        rows={3}
        className="border rounded px-3 py-2"
      />
      <button
        type="submit"
        disabled={saving || !title.trim() || !body.trim()}
        className="bg-blue-600 text-white rounded px-4 py-2 disabled:opacity-50"
      >
        {saving ? "Saving..." : "Add Note"}
      </button>
    </form>
  );
}
