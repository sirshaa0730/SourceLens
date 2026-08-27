from sentence_transformers import SentenceTransformer


MODEL_NAME = "sentence-transformers/paraphrase-multilingual-mpnet-base-v2"

model = SentenceTransformer(MODEL_NAME)


def embed_texts(texts):
    return model.encode(
        texts,
        normalize_embeddings=True
    )


def embed_query(query):
    return model.encode(
        query,
        normalize_embeddings=True
    )


if __name__ == "__main__":
    texts = [
        "NimbusNote is a note synchronization product.",
        "NimbusNote offers different pricing plans."
    ]

    embeddings = embed_texts(texts)

    print("Number of embeddings:", len(embeddings))
    print("Embedding dimensions:", len(embeddings[0]))
    print("First few values:", embeddings[0][:5])