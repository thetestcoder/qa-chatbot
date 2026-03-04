# QA Chatbot — Backend

A Python-based REST API built with **FastAPI** that powers a Retrieval-Augmented Generation (RAG) chatbot. Users can upload PDF documents and ask questions about their content. The backend handles document ingestion, vector embedding, and semantic search using FAISS and HuggingFace sentence transformers.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [FastAPI](https://fastapi.tiangolo.com/) | Web framework & REST API |
| [Uvicorn](https://www.uvicorn.org/) | ASGI server |
| [LangChain](https://www.langchain.com/) | RAG pipeline orchestration |
| [FAISS](https://faiss.ai/) | Vector similarity search |
| [HuggingFace Transformers](https://huggingface.co/sentence-transformers) | Sentence embeddings |
| [PyMuPDF](https://pymupdf.readthedocs.io/) | PDF parsing & text extraction |
| [OpenAI](https://openai.com/) | LLM for answer generation |
| [Python 3.10+](https://www.python.org/) | Runtime |

---

## Project Structure

```
backend/
├── chatbot/                  # Python virtual environment (ignored by git)
├── services/
│   ├── chat.py               # FAISS vector search (HuggingFace embeddings)
│   ├── chat_openai.py        # Answer generation using OpenAI
│   └── uploader.py           # PDF ingestion & vector store creation
├── vector_files/             # Persisted FAISS index (ignored by git)
│   ├── index.faiss
│   └── index.pkl
├── main.py                   # App entry point (Uvicorn runner)
├── server.py                 # FastAPI app & route definitions
└── requirements.txt          # Python dependencies
```

---

## Getting Started

### Prerequisites

- Python 3.10 or higher
- `pip` package manager

### 1. Clone the repository

```bash
git clone https://github.com/your-username/qa-chatbot.git
cd qa-chatbot/backend
```

### 2. Create and activate a virtual environment

```bash
# Create virtual environment
python -m venv chatbot

# Activate — Windows
chatbot\Scripts\activate

# Activate — macOS/Linux
source chatbot/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Set up environment variables

Create a `.env` file in the `backend/` directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

> ⚠️ Never commit your `.env` file. It is already listed in `.gitignore`.

### 5. Run the server

```bash
python main.py
```

The API will be available at `http://localhost:8000`.

You can also run with Uvicorn directly with auto-reload for development:

```bash
uvicorn server:app --reload --host 0.0.0.0 --port 8000
```

---

## API Endpoints

### `GET /`

Health check endpoint.

**Response:**
```json
{
  "message": "Thanks for using our chatbot!"
}
```

---

### `POST /upload`

Upload a PDF file. The backend will parse it, split it into chunks, generate embeddings, and store them in a local FAISS vector index.

**Request:** `multipart/form-data`

| Field | Type | Description |
|---|---|---|
| `file` | `UploadFile` | PDF file to upload |

**Response:**
```json
{
  "message": "File uploaded: your-file.pdf"
}
```

---

### `POST /chat`

Ask a question about the uploaded document. The backend performs a semantic similarity search against the stored vectors and returns the most relevant document chunks.

**Request:** `application/json`

```json
{
  "message": "What is the main topic of the document?"
}
```

**Response:**
```json
{
  "message": "You said: What is the main topic of the document?",
  "answer": "...relevant extracted content from the PDF..."
}
```

---

## How the RAG Pipeline Works

```
PDF Upload
    │
    ▼
PyMuPDF (text extraction)
    │
    ▼
RecursiveCharacterTextSplitter
(chunk_size=1000, chunk_overlap=200)
    │
    ▼
HuggingFace Embeddings
(sentence-transformers)
    │
    ▼
FAISS Vector Store  ──── saved to vector_files/
    │
    ▼
User Question
    │
    ▼
Similarity Search (top 3 chunks)
    │
    ▼
Relevant Document Chunks returned as Answer
```

1. **Ingestion** — The uploaded PDF is saved to a temp file and loaded with `PyMuPDFLoader`.
2. **Chunking** — Text is split into overlapping chunks of 1000 characters to preserve context.
3. **Embedding** — Each chunk is converted to a vector using HuggingFace sentence transformers.
4. **Storage** — Vectors are persisted locally using FAISS in the `vector_files/` directory.
5. **Retrieval** — On a chat query, the top 3 most similar chunks are retrieved via cosine similarity.
6. **Response** — The matched chunks are returned as the answer to the user.

---

## Interactive API Docs

FastAPI provides built-in interactive documentation:

| Interface | URL |
|---|---|
| Swagger UI | [http://localhost:8000/docs](http://localhost:8000/docs) |
| ReDoc | [http://localhost:8000/redoc](http://localhost:8000/redoc) |

---

## Screenshots

### 📋 Swagger UI — Interactive API Docs
> 📸 Screenshot coming soon — run the server and visit `http://localhost:8000/docs`, take a screenshot, and save it as `screenshots/swagger-ui.png` to display it here.

### 📄 ReDoc — API Reference
> 📸 Screenshot coming soon — run the server and visit `http://localhost:8000/redoc`, take a screenshot, and save it as `screenshots/redoc.png` to display it here.

### 💬 Chat Interface (Frontend)
![Chat Screen](../screenshots/chat-screen.png)

---

## Notes

- The `vector_files/` directory is generated after the first successful PDF upload. It is excluded from version control via `.gitignore`.
- The virtual environment folder `chatbot/` is also excluded from version control.
- Only one document index is maintained at a time. Uploading a new PDF will overwrite the existing vector store.