# Todo AI App

A todo app built with React and Vite that lets you add, edit, and remove tasks, with an **AI-powered “Suggest next todo”** feature using OpenAI.

## Features

- **Add** – Create new todos (Enter or Add button)
- **Edit** – Change any todo inline (Edit → Save / Cancel)
- **Remove** – Delete a todo
- **Suggest next todo** – Sends your current list to OpenAI and suggests a logical next task; you can Add or Dismiss

## Tech stack

- **Frontend:** React 19, Vite 7
- **Backend:** Node.js, Express (proxy for OpenAI so the API key stays server-side)
- **AI:** OpenAI API (gpt-4o-mini) for suggestions

## Prerequisites

- Node.js 18+
- An [OpenAI API key](https://platform.openai.com/api-keys) (billing/credits required for API calls)

## Setup

1. **Clone and install**

   ```bash
   git clone <repo-url>
   cd todo-ai-app
   npm install
   cd server && npm install && cd ..
   ```

2. **Configure the API key**

   Copy the example env file and add your OpenAI key:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set `OPENAI_API_KEY` to your key. Do not commit `.env`.

## Run

**Option A – Frontend and backend together (recommended)**

```bash
npm run dev:all
```

- App: http://localhost:5173  
- Backend: http://localhost:3001 (proxied via `/api`)

**Option B – Separate terminals**

```bash
# Terminal 1 – backend
npm run dev:server

# Terminal 2 – frontend
npm run dev
```

Then open http://localhost:5173.

## Scripts

| Script        | Description                          |
|---------------|--------------------------------------|
| `npm run dev` | Start Vite dev server only           |
| `npm run dev:server` | Start backend only (port 3001) |
| `npm run dev:all`    | Start backend + Vite together       |
| `npm run build`      | Build for production                 |
| `npm run preview`    | Preview production build             |

## License

MIT
