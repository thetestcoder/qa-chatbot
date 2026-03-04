# QA Chatbot — Frontend

A React + TypeScript + Vite frontend for the QA Chatbot application. Upload PDF documents and ask questions about their content through an intuitive chat interface.

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [React](https://react.dev/) | 19 | UI library |
| [TypeScript](https://www.typescriptlang.org/) | 5.9 | Type safety |
| [Vite](https://vite.dev/) | 7 | Build tool & dev server |
| [React Router DOM](https://reactrouter.com/) | 7 | Client-side routing |
| [Bootstrap](https://getbootstrap.com/) | 5.3 | CSS framework |
| [React Bootstrap](https://react-bootstrap.github.io/) | 2.10 | Bootstrap React components |
| [Lucide React](https://lucide.dev/) | 0.576 | Icon library |

---

## Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── ChatList.tsx    # Renders the list of chat messages
│   │   ├── FileCard.tsx    # Card UI for uploaded file display
│   │   └── Nav.tsx         # Top navigation bar
│   ├── screens/
│   │   ├── Home.tsx        # Landing / home page
│   │   ├── Upload.tsx      # PDF file upload screen
│   │   ├── Chat.tsx        # Chat interface screen
│   │   └── Chat.module.css # Scoped styles for Chat screen
│   ├── App.tsx             # Root component with route definitions
│   └── main.tsx            # Application entry point
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
└── package.json
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) v9 or higher (or `yarn` / `pnpm`)
- Backend server running on `http://localhost:8000` (see [backend README](../backend/README.md))

---

## Getting Started

### 1. Navigate to the frontend directory

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the `frontend/` directory:

```env
VITE_API_BASE_URL=http://localhost:8000
```

### 4. Start the development server

```bash
npm run dev
```

The app will be available at **http://localhost:5173**

---

## Available Scripts

| Script | Command | Description |
|---|---|---|
| Dev server | `npm run dev` | Starts Vite dev server with HMR |
| Build | `npm run build` | Type-checks and builds for production |
| Preview | `npm run preview` | Serves the production build locally |
| Lint | `npm run lint` | Runs ESLint across all source files |

---

## Application Pages

| Route | Screen | Description |
|---|---|---|
| `/` | `Home` | Landing page |
| `/upload` | `Upload` | Upload a PDF document to the backend |
| `/chat` | `Chat` | Ask questions about the uploaded document |

---

## Screenshots

### 💬 Chat Interface
![Chat Screen](../screenshots/chat-screen.png)

### 🏠 Home Page
> 📸 Screenshot coming soon — add `screenshots/home-screen.png` to display it here.

### 📤 Upload Page
> 📸 Screenshot coming soon — add `screenshots/upload-screen.png` to display it here.

---

## How It Works

1. **Upload** — Navigate to `/upload` and select a PDF file. The file is sent to the backend `POST /upload` endpoint, where it is parsed, chunked, embedded, and stored in a FAISS vector store.

2. **Chat** — Navigate to `/chat` and type a question. The question is sent to the backend `POST /chat` endpoint, which performs a similarity search over the vector store and returns the most relevant document chunks as the answer.

---

## Building for Production

```bash
npm run build
```

Output is generated in the `dist/` folder and can be served with any static file server or CDN.