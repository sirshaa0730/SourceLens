from pathlib import Path

DOCUMENTS_DIR = Path("recruit-task-rag-docs")

for document in sorted(DOCUMENTS_DIR.glob("*.md")):
    print(f"\n{'=' * 60}")
    print(f"DOCUMENT: {document.name}")
    print(f"{'=' * 60}")

    text = document.read_text(encoding="utf-8")

    print(text[:1000])