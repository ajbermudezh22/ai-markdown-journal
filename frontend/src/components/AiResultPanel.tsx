import { X, Check } from "lucide-react";
import MarkdownPreview from "./MarkdownPreview";

interface AiResultPanelProps {
  result: string;
  onApply: () => void;
  onDismiss: () => void;
}

export default function AiResultPanel({
  result,
  onApply,
  onDismiss,
}: AiResultPanelProps) {
  return (
    <div className="w-80 bg-slate-900 border-l border-slate-700 flex flex-col shrink-0 animate-slide-in">
      <div className="flex items-center justify-between p-3 border-b border-slate-700">
        <h3 className="text-sm font-medium text-slate-200">AI Result</h3>
        <button
          onClick={onDismiss}
          className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        <MarkdownPreview content={result} />
      </div>
      <div className="p-3 border-t border-slate-700 flex gap-2">
        <button
          onClick={onApply}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition-colors cursor-pointer"
        >
          <Check size={14} />
          Apply
        </button>
        <button
          onClick={onDismiss}
          className="flex-1 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors cursor-pointer"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
