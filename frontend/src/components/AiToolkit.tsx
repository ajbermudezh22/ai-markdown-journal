import { Sparkles, SpellCheck, ListChecks, Loader2 } from "lucide-react";
import type { PromptType } from "../types/note";

interface AiToolkitProps {
  onAction: (type: PromptType) => void;
  loading: PromptType | null;
}

const actions: { type: PromptType; label: string; icon: typeof Sparkles }[] = [
  { type: "summarize", label: "Summarize", icon: Sparkles },
  { type: "fix_grammar", label: "Fix Grammar", icon: SpellCheck },
  { type: "action_items", label: "Action Items", icon: ListChecks },
];

export default function AiToolkit({ onAction, loading }: AiToolkitProps) {
  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-slate-800 border border-slate-700 rounded-full px-3 py-2 shadow-lg">
      {actions.map(({ type, label, icon: Icon }) => (
        <button
          key={type}
          onClick={() => onAction(type)}
          disabled={loading !== null}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-slate-300 hover:bg-slate-700 hover:text-white"
        >
          {loading === type ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Icon size={14} />
          )}
          {label}
        </button>
      ))}
    </div>
  );
}
