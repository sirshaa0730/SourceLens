import numpy as np

from backend.embedder import embed_query


def cosine_similarity(a, b):
    return np.dot(a, b)


def retrieve(query, chunks, chunk_embeddings, top_k=3):
    query_embedding = embed_query(query)

    scores = []

    for chunk, embedding in zip(chunks, chunk_embeddings):
        score = cosine_similarity(query_embedding, embedding)

        scores.append({
            "text": chunk,
            "score": float(score)
        })

    scores.sort(key=lambda item: item["score"], reverse=True)

    return scores[:top_k]