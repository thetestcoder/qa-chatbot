# QA Chatbot

A full-stack AI-powered Question & Answer chatbot that lets you upload a PDF document and ask natural language questions about its content. Built with a **React + TypeScript** frontend and a **Python + FastAPI** backend using a RAG (Retrieval-Augmented Generation) pipeline.

---

## How It Works

1. **Upload** a PDF file via the Upload page.
2. The backend extracts text from the PDF, splits it into chunks, generates vector embeddings using HuggingFace Sentence Transformers, and stores them in a FAISS vector store.
3. **Ask a question** in the Chat page.
4. The backend performs a similarity search against the stored vectors and returns the most relevant document chunks as the answer.

---

## Screenshots

### 💬 Chat Interface
![Chat Screen](./screenshots/chat-screen.png)

### 🏠 Home Page
> 📸 Screenshot coming soon — add `screenshots/home-screen.png` to display it here.

### 📤 Upload Page
> 📸 Screenshot coming soon — add `screenshots/upload-screen.png` to display it here.

---

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool & dev server |
| React Router v7 | Client-side routing |
| Bootstrap 5 + React Bootstrap | UI components & styling |
| Lucide React | Icons |

### Backend
| Technology | Purpose |
|---|---|
| Python | Core language |
| FastAPI | REST API framework |
| Uvicorn | ASGI server |
| LangChain | RAG pipeline orchestration |
| FAISS | Vector similarity search |
| HuggingFace Sentence Transformers | Text embeddings |
| PyMuPDF | PDF text extraction |
| OpenAI | LLM integration |

---

## Project Structure

```
qa-chatbot/
├── frontend/                  # React + TypeScript + Vite app
│   ├── public/                # Static assets
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── ChatList.tsx   # Renders chat messages
│   │   │   ├── FileCard.tsx   # Uploaded file card display
│   │   │   └── Nav.tsx        # Navigation bar
│   │   ├── screens/           # Page-level components
│   │   │   ├── Home.tsx       # Landing / home page
│   │   │   ├── Chat.tsx       # Chat interface
│   │   │   ├── Chat.module.css
│   │   │   └── Upload.tsx     # PDF upload page
│   │   ├── App.tsx            # Root component & routes
│   │   └── main.tsx           # Entry point
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── backend/                   # Python + FastAPI app
│   ├── services/
│   │   ├── chat.py            # Vector store query logic
│   │   ├── chat_openai.py     # OpenAI-integrated answer generation
│   │   └── uploader.py        # PDF processing & embedding pipeline
│   ├── vector_files/          # FAISS index (auto-generated, gitignored)
│   │   ├── index.faiss
│   │   └── index.pkl
│   ├── server.py              # FastAPI app & route definitions
│   ├── main.py                # Uvicorn entry point
│   └── requirements.txt       # Python dependencies
│
├── .gitignore                 # Root-level gitignore
└── README.md                  # You are here
```

---

## Prerequisites

Make sure you have the following installed:

- **Node.js** v18+ and **npm**
- **Python** 3.10+
- **pip**

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/qa-chatbot.git
cd qa-chatbot
```

### 2. Backend Setup

```bash
cd backend

# Create and activate a virtual environment
python -m venv chatbot

# On Windows
chatbot\Scripts\activate

# On macOS/Linux
source chatbot/bin/activate

# Install dependencies
pip install -r requirements.txt
```

#### Environment Variables

Create a `.env` file inside the `backend/` directory:

```
OPENAI_API_KEY=your_openai_api_key_here
```

> **Note:** The `OPENAI_API_KEY` is required for the OpenAI-powered chat service. Never commit your `.env` file.

#### Run the Backend

```bash
python main.py
```

The API will be available at: `http://localhost:8000`

---

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at: `http://localhost:5173`

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Health check |
| `POST` | `/upload` | Upload a PDF file to build the vector store |
| `POST` | `/chat` | Send a question and receive a relevant answer |

### POST `/upload`
- **Body**: `multipart/form-data` with a `file` field (PDF)
- **Response**: `{ "message": "File uploaded: <filename>" }`

### POST `/chat`
- **Body**: `{ "message": "Your question here" }`
- **Response**: `{ "message": "You said: ...", "answer": "..." }`

---

## Available Scripts

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

### Backend

| Command | Description |
|---|---|
| `python main.py` | Start the FastAPI server |

---

## Notes

- The `vector_files/` directory is auto-generated when a PDF is uploaded. It is gitignored since it contains binary FAISS index files.
- A new PDF upload **overwrites** the existing vector store. Only one document is indexed at a time.
- The backend allows all CORS origins in development (`*`). Restrict this before deploying to production.

---

## License

This project is licensed under the [MIT License](LICENSE).