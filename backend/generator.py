import os

from dotenv import load_dotenv
from google import genai


load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

client = genai.Client(api_key=api_key)


def generate_answer(question, retrieved_passages, language="English"):

    context = "\n\n".join(
        f"[Source {i + 1}]\n{passage}"
        for i, passage in enumerate(retrieved_passages)
    )

    prompt = f"""
You are SourceLens, a document-grounded question-answering assistant.

Your job is to answer the user's question using ONLY the information
contained in the provided context.

LANGUAGE REQUIREMENT:
The user's selected language is: {language}

You MUST write your entire final answer in {language}.

Do NOT answer in English unless the selected language is English.

The documents may be written in English or another language.
If necessary, translate the information from the context into {language},
but DO NOT change, add, or invent any factual information.

Preserve:
- Names
- Numbers
- Prices
- Dates
- Limits
- Technical terms
- Important conditions

Do not use outside knowledge.
Do not assume information that is not present in the context.
Do not invent facts.

Give a complete and useful answer.

For questions about lists, plans, features, pricing, procedures,
comparisons, or specifications:

- Include all relevant items found in the context.
- Include important numbers, limits, prices, dates, and conditions.
- Use bullet points or headings when they improve readability.
- Do not omit relevant details simply to make the answer shorter.

For simple questions, keep the answer concise but complete.

If the answer cannot be found in the provided context,
respond in {language} with the equivalent of:

"I couldn't find that information in the provided documents."

Question:
{question}

Context:
{context}

FINAL ANSWER:
Write ONLY the answer to the user in {language}.
"""

    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=prompt
    )

    return response.text