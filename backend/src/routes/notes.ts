import { Router } from "express";
import Note from "../models/Note.ts";
import { processContent, type PromptType } from "../services/aiService.ts";

const router = Router();

// AI assist — must be before /:id to avoid "ai-assist" being treated as an ID
router.post("/ai-assist", async (req, res) => {
  const { promptType, content } = req.body as {
    promptType: PromptType;
    content: string;
  };

  if (!promptType || !content) {
    res.status(400).json({ error: "promptType and content are required" });
    return;
  }

  const result = await processContent(promptType, content);
  res.json({ result });
});

// GET all notes
router.get("/", async (_req, res) => {
  const notes = await Note.find().sort({ updatedAt: -1 });
  res.json(notes);
});

// POST create note
router.post("/", async (req, res) => {
  const note = await Note.create(req.body);
  res.status(201).json(note);
});

// PUT update note
router.put("/:id", async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(note);
});

// DELETE note
router.delete("/:id", async (req, res) => {
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json({ message: "Note deleted" });
});

export default router;
