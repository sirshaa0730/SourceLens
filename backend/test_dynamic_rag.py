from rag import RAGEngine


rag = RAGEngine()

print("\nRAG ENGINE READY")
print(f"Loaded {len(rag.chunks)} chunks")


while True:
    question = input("\nAsk SourceLens (type 'exit' to quit): ")

    if question.lower() == "exit":
        break

    result = rag.ask(question)

    print("\nANSWER")
    print("=" * 60)
    print(result["answer"])

    print("\nSOURCES")
    print("=" * 60)

    for source in result["sources"]:
        print(f"\nDocument: {source['document']}")
        print(f"Chunk: {source['id']}")
        print(f"Similarity: {source['score']:.4f}")