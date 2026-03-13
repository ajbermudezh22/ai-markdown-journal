import { Plus, FileText } from "lucide-react";
import type { Note } from "../types/note";

interface SidebarProps {
  notes: Note[];
  activeNoteId: string | null;
  onSelectNote: (id: string) => void;
  onNewNote: () => void;
}

export default function Sidebar({
  notes,
  activeNoteId,
  onSelectNote,
  onNewNote,
}: SidebarProps) {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0">
      <div className="p-4 border-b border-slate-800">
        <button
          onClick={onNewNote}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition-colors cursor-pointer"
        >
          <Plus size={16} />
          New Note
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto p-2">
        {notes.map((note) => (
          <button
            key={note._id}
            onClick={() => onSelectNote(note._id)}
            className={`w-full text-left px-3 py-2 rounded-lg mb-1 flex items-center gap-2 text-sm transition-colors cursor-pointer ${
              activeNoteId === note._id
                ? "bg-slate-800 text-white border-l-2 border-cyan-400"
                : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            }`}
          >
            <FileText size={14} className="shrink-0" />
            <span className="truncate">{note.title || "Untitled"}</span>
          </button>
        ))}
        {notes.length === 0 && (
          <p className="text-slate-500 text-sm text-center mt-8">
            No notes yet
          </p>
        )}
      </nav>
    </aside>
  );
}
