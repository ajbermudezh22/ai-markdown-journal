export interface Note {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export type PromptType = "summarize" | "fix_grammar" | "action_items";
