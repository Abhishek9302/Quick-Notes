"use client";

import { useEffect, useState } from "react";
import { getNotes } from "@/lib/api";
import NoteCard from "@/components/NoteCard";
import NoteForm from "@/components/NoteForm";

export default function HomePage() {
  const [notes, setNotes] = useState<{ id: string; title: string; body: string; created_at: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      setLoading(true);
      setError(null);
      const data = await getNotes();
      setNotes(Array.isArray(data) ? data : data.notes || []);
    } catch (e) {
      setError("Failed to load notes");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Quick Notes</h1>
      <div className="flex flex-col gap-6">
        <NoteForm onCreated={load} />
        {loading && <p className="text-sm text-slate-500">Loading...</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}
        {!loading && notes.length === 0 && (
          <p className="text-sm text-slate-500">No notes yet. Add one above.</p>
        )}
        {notes.map((n) => (
          <NoteCard key={n.id} note={n} onDeleted={load} />
        ))}
      </div>
    </main>
  );
}
