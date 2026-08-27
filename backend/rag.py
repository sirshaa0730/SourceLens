from pathlib import Path

from backend.chunker import chunk_text
from backend.embedder import embed_texts
from backend.retriever import retrieve
from backend.generator import generate_answer


DOCUMENTS_DIR = Path("recruit-task-rag-docs")


class RAGEngine:
    def __init__(self):
        self.chunks = []
        self.embeddings = []
        self.build_knowledge_base()

    def load_documents(self):
        documents = []

        for path in sorted(DOCUMENTS_DIR.glob("*.md")):
            if path.name == "README.md":
                continue

            documents.append({
                "name": path.name,
                "text": path.read_text(encoding="utf-8")
            })

        return documents

    def build_knowledge_base(self):
        documents = self.load_documents()

        for document in documents:
            document_chunks = chunk_text(document["text"])

            for index, chunk in enumerate(document_chunks, start=1):
                self.chunks.append({
                    "id": f"{document['name']}-chunk-{index}",
                    "document": document["name"],
                    "text": chunk
                })

        self.embeddings = embed_texts(
            [chunk["text"] for chunk in self.chunks]
        )

    def ask(self, question, language="English"):
        results = retrieve(
            question,
            [chunk["text"] for chunk in self.chunks],
            self.embeddings,
            top_k=3
        )

        passages = [
            result["text"]
            for result in results
        ]

        answer = generate_answer(
            question,
            passages,
            language
        )

        sources = []

        for result in results:
            matching_chunk = next(
                chunk
                for chunk in self.chunks
                if chunk["text"] == result["text"]
            )

            sources.append({
                "id": matching_chunk["id"],
                "document": matching_chunk["document"],
                "score": result["score"],
                "text": result["text"]
            })

        return {
            "answer": answer,
            "sources": sources
        }