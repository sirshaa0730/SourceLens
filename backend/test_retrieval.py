from pathlib import Path

from chunker import chunk_text
from embedder import embed_texts
from retriever import retrieve


DOCUMENTS_DIR = Path("recruit-task-rag-docs")


def load_documents():
    documents = []

    for path in sorted(DOCUMENTS_DIR.glob("*.md")):
        if path.name == "README.md":
            continue

        text = path.read_text(encoding="utf-8")

        documents.append({
            "name": path.name,
            "text": text
        })

    return documents


documents = load_documents()

all_chunks = []

for document in documents:
    chunks = chunk_text(document["text"])

    for index, chunk in enumerate(chunks, start=1):
        all_chunks.append({
            "id": f"{document['name']}-chunk-{index}",
            "document": document["name"],
            "text": chunk
        })


print(f"Loaded {len(documents)} documents")
print(f"Created {len(all_chunks)} chunks")


embeddings = embed_texts(
    [chunk["text"] for chunk in all_chunks]
)

question = "What plans does NimbusNote offer?"

results = retrieve(
    question,
    [chunk["text"] for chunk in all_chunks],
    embeddings,
    top_k=3
)


print("\n" + "=" * 60)
print("QUESTION")
print("=" * 60)
print(question)

print("\n" + "=" * 60)
print("TOP 3 RETRIEVED PASSAGES")
print("=" * 60)

for i, result in enumerate(results, start=1):
    matching_chunk = next(
        chunk for chunk in all_chunks
        if chunk["text"] == result["text"]
    )

    print(f"\n[{i}]")
    print(f"Chunk ID: {matching_chunk['id']}")
    print(f"Document: {matching_chunk['document']}")
    print(f"Similarity: {result['score']:.4f}")
    print(f"Passage: {result['text'][:500]}")