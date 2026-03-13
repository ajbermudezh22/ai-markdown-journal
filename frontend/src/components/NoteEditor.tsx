import { useEffect, useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import type { Note, PromptType } from "../types/note";
import MarkdownPreview from "./MarkdownPreview";
import AiToolkit from "./AiToolkit";
import AiResultPanel from "./AiResultPanel";
import { aiAssist } from "../utils/api";

interface NoteEditorProps {
  note: Note;
  onUpdate: (id: string, data: Partial<Pick<Note, "title" | "content">>) => void;
  onDelete: (id: string) => void;
}

export default function NoteEditor({ note, onUpdate, onDelete }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [aiLoading, setAiLoading] = useState<PromptType | null>(null);
  const [aiResult, setAiResult] = useState<string | null>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout>>(null);

  // Sync state when switching notes
  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
    setAiResult(null);
    setAiLoading(null);
  }, [note._id]);

  // Debounced auto-save
  useEffect(() => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      if (title !== note.title || content !== note.content) {
        onUpdate(note._id, { title, content });
      }
    }, 300);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [title, content]);

  const handleAiAction = async (type: PromptType) => {
    if (!content.trim()) return;
    setAiLoading(type);
    try {
      const result = await aiAssist(type, content);
      setAiResult(result);
    } catch {
      setAiResult("Error: Failed to get AI response. Please try again.");
    } finally {
      setAiLoading(null);
    }
  };

  const handleApplyAiResult = () => {
    if (aiResult) {
      setContent(aiResult);
      setAiResult(null);
    }
  };

  return (
    <div className="flex-1 flex min-w-0">
      <div className="flex-1 flex flex-col relative min-w-0">
        {/* Header */}
        <div className="flex items-center gap-2 p-3 border-b border-slate-800">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title..."
            className="flex-1 bg-transparent text-xl font-semibold text-slate-100 outline-none placeholder:text-slate-600"
          />
          <button
            onClick={() => onDelete(note._id)}
            className="p-2 rounded-lg hover:bg-red-900/30 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
            title="Delete note"
          >
            <Trash2 size={16} />
          </button>
        </div>

        {/* Split pane editor */}
        <div className="flex-1 flex min-h-0">
          {/* Raw markdown */}
          <div className="flex-1 border-r border-slate-800">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your markdown here..."
              className="w-full h-full p-4 bg-transparent text-slate-300 text-sm font-mono resize-none outline-none placeholder:text-slate-600"
            />
          </div>
          {/* Preview */}
          <div className="flex-1 overflow-y-auto">
            <MarkdownPreview content={content} />
          </div>
        </div>

        {/* AI Toolkit */}
        <AiToolkit onAction={handleAiAction} loading={aiLoading} />
      </div>

      {/* AI Result Panel */}
      {aiResult && (
        <AiResultPanel
          result={aiResult}
          onApply={handleApplyAiResult}
          onDismiss={() => setAiResult(null)}
        />
      )}
    </div>
  );
}
