export type PromptType = "summarize" | "fix_grammar" | "action_items";

export async function processContent(
  promptType: PromptType,
  content: string
): Promise<string> {
  // Simulate API latency
  await new Promise((resolve) => setTimeout(resolve, 500));

  const wordCount = content.split(/\s+/).length;

  switch (promptType) {
    case "summarize":
      return `## Summary\n\nThis note contains ${wordCount} words. The main topics discussed include the key points outlined in the document.\n\n**Key takeaways:**\n- The note covers important concepts\n- Several action-worthy items are mentioned\n- Further review may be beneficial`;

    case "fix_grammar":
      return content
        .replace(/\s{2,}/g, " ")
        .replace(/\bi\b/g, "I")
        .replace(/([.!?])\s*([a-z])/g, (_, p, l) => `${p} ${l.toUpperCase()}`);

    case "action_items":
      return `## Action Items\n\n- [ ] Review the main points discussed in this note\n- [ ] Follow up on key topics mentioned\n- [ ] Schedule time to address outstanding items\n- [ ] Share relevant findings with the team`;

    default:
      throw new Error(`Unknown prompt type: ${promptType}`);
  }
}
