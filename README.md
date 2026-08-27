# SourceLens

SourceLens is an AI-based system that helps users find answers from documents.

Users can upload documents, ask questions, and get answers based on the information inside those documents.

## Features

- Upload documents
- Ask questions about documents
- Find relevant information from documents
- Generate answers using AI
- Simple web interface
- Uses RAG for document-based question answering

## How SourceLens Works

SourceLens uses RAG (Retrieval-Augmented Generation).

The process is:

1. The user uploads a document.
2. The document is divided into smaller text sections.
3. The text is converted into embeddings.
4. When the user asks a question, relevant sections are searched.
5. The AI uses the relevant sections to create an answer.
6. The answer is displayed on the website.

## Project Structure

```text
SourceLens/
│
├── backend/
│   ├── __init__.py
│   ├── api.py
│   ├── chunker.py
│   ├── embedder.py
│   ├── generator.py
│   ├── main.py
│   ├── rag.py
│   ├── retriever.py
│   ├── test_dynamic_rag.py
│   ├── test_gemini.py
│   ├── test_generator.py
│   ├── test_rag.py
│   └── test_retrieval.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
│
├── recruit-task-rag-docs/
│   ├── 01-getting-started.md
│   ├── 02-pricing-and-plans.md
│   ├── 03-troubleshooting.md
│   └── README.md
│
├── .gitignore
├── package-lock.json
├── package.json
└── README.md

##Backend
The backend is responsible for the main processing of SourceLens.
It handles:
- Reading and processing documents
- Splitting text into chunks
- Creating embeddings
- Finding relevant information
- Running the RAG pipeline
- Generating AI answers
- Handling API requests

##Frontend
The frontend is the part that users see and interact with.
It allows users to:
- Upload documents
- Ask questions
- See the generated answers
- Use the SourceLens interface

##Document Files
The recruit-task-rag-docs folder contains the sample documents used with the RAG system.
Technologies Used
- Python
- FastAPI
- React
- Vite
- JavaScript
- HTML
- CSS
- RAG
- Embeddings
- Gemini API

##Running the Project
>>Start the Backend
>>Create a Python virtual environment:
python -m venv .venv
>>On Windows, activate it using:
.venv\Scripts\activate
>>Install the required Python packages:
pip install -r requirements.txt
>>Then start the backend:
uvicorn backend.main:app --reload
>>Start the Frontend
>Open another terminal and enter the frontend folder:
>cd frontend
>Install the frontend packages:
>npm install
>Start the frontend:
>npm run dev
>The terminal will show the local address where the frontend is running.

##Environment Variables
>Secret information such as API keys should be kept inside a .env file.
Example:
>GEMINI_API_KEY=your_api_key_here
The .env file should not be uploaded to GitHub.
>Testing
The backend contains test files for different parts of SourceLens.

Some of them are:
test_dynamic_rag.py
test_gemini.py
test_generator.py
test_rag.py
test_retrieval.py
These tests can be used to check the different parts of the system.

##Purpose
SourceLens is designed to make it easier to get information from documents.
Instead of manually going through the whole document, users can ask a question and get an answer based on the document content.
Future Improvements
Possible future improvements include:
- Supporting more document formats
- Improving document search
- Adding more AI models
- Adding user authentication
- Deploying the system to the cloud
- Improving error handling
- Adding better document management

Author
Swetaparna Dasgupta