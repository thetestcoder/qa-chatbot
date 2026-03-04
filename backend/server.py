from fastapi import FastAPI, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from services.uploader import uploadFile
from services.chat_openai import generate_answer
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str


@app.get("/")
async def root():
    return {"message": "Thanks for using our chatbot!"}


@app.post('/chat')
async def chat(chat_request: ChatRequest):
    answer = generate_answer(chat_request.message)
    return {"message": f"You said: {chat_request.message}", "answer": answer}

@app.post("/upload")
async def upload(file: UploadFile):
    uploadFile(file)
    return {"message": f"File uploaded: {file.filename}"}
