def chunk_text(text, chunk_size=120, overlap=30):
    words = text.split()

    chunks = []

    start = 0

    while start < len(words):
        end = start + chunk_size

        chunk = " ".join(words[start:end])

        chunks.append(chunk)

        start += chunk_size - overlap

    return chunks

if __name__ == "__main__":
    sample_text = """
    NimbusNote is a fictional note-syncing product.
    It allows users to create and synchronize notes.
    Notes can be shared across supported devices.
    """

    chunks = chunk_text(sample_text, chunk_size=10, overlap=3)

    for i, chunk in enumerate(chunks, start=1):
        print(f"\nCHUNK {i}")
        print(chunk)

