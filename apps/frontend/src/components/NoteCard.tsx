"use client";

import { deleteNote } from "@/lib/api";

export default function NoteCard({
  note,
  onDeleted
}: {
  note: { id: string; title: string; body: string; created_at: string };
  onDeleted: () => void;
}) {
  async function handleDelete() {
    try {
      await deleteNote(note.id);
      onDeleted();
    } catch (e) {
      alert("Failed to delete note");
    }
  }

  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-semibold text-lg">{note.title}</h2>
          <p className="text-slate-700 whitespace-pre-wrap">{note.body}</p>
        </div>
        <button
          onClick={handleDelete}
          className="text-red-600 hover:text-red-700 text-sm"
        >
          Delete
        </button>
      </div>
      <p className="text-xs text-slate-400 mt-2">
        {new Date(note.created_at).toLocaleString()}
      </p>
    </div>
  );
}
