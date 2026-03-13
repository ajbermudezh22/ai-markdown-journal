import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import type { Note } from "./types/note";
import { fetchNotes, createNote, updateNote, deleteNote } from "./utils/api";
import Sidebar from "./components/Sidebar";
import NoteEditor from "./components/NoteEditor";

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  const activeNote = notes.find((n) => n._id === activeNoteId) ?? null;

  useEffect(() => {
    fetchNotes().then((data) => {
      setNotes(data);
      if (data.length > 0) setActiveNoteId(data[0]._id);
    });
  }, []);

  const handleNewNote = async () => {
    try {
      const note = await createNote();
      setNotes((prev) => [note, ...prev]);
      setActiveNoteId(note._id);
    } catch (err) {
      console.error("Failed to create note:", err);
      alert("Failed to create note. Is the backend running?");
    }
  };

  const handleUpdateNote = async (
    id: string,
    data: Partial<Pick<Note, "title" | "content">>
  ) => {
    const updated = await updateNote(id, data);
    setNotes((prev) => prev.map((n) => (n._id === id ? updated : n)));
  };

  const handleDeleteNote = async (id: string) => {
    await deleteNote(id);
    setNotes((prev) => prev.filter((n) => n._id !== id));
    setActiveNoteId((prev) => {
      if (prev !== id) return prev;
      const remaining = notes.filter((n) => n._id !== id);
      return remaining.length > 0 ? remaining[0]._id : null;
    });
  };

  return (
    <div className="h-screen w-screen bg-slate-950 flex flex-col text-slate-100">
      {/* Header */}
      <header className="flex items-center gap-2 px-4 py-3 border-b border-slate-800 bg-slate-900/50 shrink-0">
        <BookOpen size={20} className="text-cyan-400" />
        <h1 className="text-base font-semibold tracking-tight">
          AI Markdown Journal
        </h1>
      </header>

      {/* Main layout */}
      <div className="flex flex-1 min-h-0">
        <Sidebar
          notes={notes}
          activeNoteId={activeNoteId}
          onSelectNote={setActiveNoteId}
          onNewNote={handleNewNote}
        />

        {activeNote ? (
          <NoteEditor
            key={activeNote._id}
            note={activeNote}
            onUpdate={handleUpdateNote}
            onDelete={handleDeleteNote}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-500">
            <div className="text-center">
              <BookOpen size={48} className="mx-auto mb-4 opacity-30" />
              <p>Select a note or create a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
