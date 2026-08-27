from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from backend.rag import RAGEngine


app = FastAPI(title="SourceLens API")


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


rag = RAGEngine()


class AskRequest(BaseModel):
    question: str
    language: str = "English"


@app.get("/")
def root():
    return {
        "message": "SourceLens API is running"
    }


@app.post("/ask")
def ask(request: AskRequest):
    return rag.ask(
        request.question,
        request.language
    )