from rag import ask


question = "What plans does NimbusNote offer?"

result = ask(question)

print("\nANSWER")
print("=" * 60)
print(result["answer"])

print("\nSOURCES")
print("=" * 60)

for source in result["sources"]:
    print(f"\nDocument: {source['document']}")
    print(f"Chunk: {source['id']}")
    print(f"Similarity: {source['score']:.4f}")