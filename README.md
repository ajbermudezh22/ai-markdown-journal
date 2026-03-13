# AI Markdown Journal

A full-stack markdown journal with AI-powered writing tools. Create and edit notes in markdown with a live preview, and use AI actions to summarize, fix grammar, or extract action items.

## Tech Stack

- **Backend:** Node.js, Express 5, TypeScript, Mongoose, MongoDB
- **Frontend:** React, TypeScript, Vite, Tailwind CSS v4
- **AI:** Mock service (designed for easy swap to OpenAI/Anthropic SDK)

## Features

- Create, edit, and delete markdown notes
- Split-pane editor with live markdown preview
- Auto-save with debounced updates
- AI toolkit with three actions:
  - **Summarize** — generate a summary of the note
  - **Fix Grammar** — clean up grammar and formatting
  - **Action Items** — extract actionable tasks
- Slide-in panel to review and apply AI results

## Prerequisites

- Node.js 18+
- MongoDB running locally (default: `mongodb://localhost:27017/ai-journal`)

```bash
# Install MongoDB on macOS
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

## Getting Started

### Backend

```bash
cd backend
npm install
npm run dev
```

Runs on `http://localhost:3001`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | List all notes |
| POST | `/api/notes` | Create a note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |
| POST | `/api/notes/ai-assist` | Run an AI action |

### AI Assist Request Body

```json
{
  "promptType": "summarize" | "fix_grammar" | "action_items",
  "content": "your note content"
}
```

## Swapping in a Real AI Provider

The AI logic lives in `backend/src/services/aiService.ts` in a single function:

```ts
export async function processContent(promptType: PromptType, content: string): Promise<string>
```

Replace the function body with a real SDK call (e.g., Anthropic, OpenAI) — no other files need to change.
