import os
from langchain_community.vectorstores import FAISS
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from dotenv import load_dotenv

load_dotenv()

embeddings = HuggingFaceEmbeddings()
store = FAISS.load_local(
    folder_path="vector_files",
    embeddings=embeddings,
    allow_dangerous_deserialization=True,
)

llm = ChatOpenAI(
    model=os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
    temperature=0.2,
    api_key=os.getenv("OPENAI_API_KEY"),
)

SYSTEM_PROMPT = """You are a helpful and knowledgeable assistant.
Your job is to answer the user's question **exclusively** based on the context
provided below, which has been retrieved from the knowledge base.

Guidelines:
- Answer clearly, concisely, and in the same language the user used.
- If the answer can be found in the context, give a complete and accurate answer.
- If the context does not contain enough information to answer the question,
  respond with: "I'm sorry, I don't have enough information to answer that question."
- Do NOT make up facts that are not in the context.
- Do NOT reference the context or documents explicitly (e.g. avoid phrases like
  "according to the document" or "the context says").
- When appropriate, use bullet points or numbered lists for clarity.

---
CONTEXT:
{context}
---"""

prompt = ChatPromptTemplate.from_messages(
    [
        ("system", SYSTEM_PROMPT),
        ("human", "{question}"),
    ]
)

chain = prompt | llm | StrOutputParser()

def get_relevant_docs(query: str, k: int = 4):
    """Retrieve the top-k most relevant document chunks for *query*."""
    return store.similarity_search(query, k=k)


def build_context(docs) -> str:
    """Concatenate retrieved chunks into a single context block."""
    sections = []
    for i, doc in enumerate(docs, start=1):
        source = doc.metadata.get("source", "unknown")
        page = doc.metadata.get("page", "?")
        header = f"[Excerpt {i} | source: {os.path.basename(source)}, page: {page}]"
        sections.append(f"{header}\n{doc.page_content.strip()}")
    return "\n\n".join(sections)


def generate_answer(query: str) -> str:
    """
    Full RAG pipeline:
      1. Retrieve relevant chunks from the vector store.
      2. Build a context string.
      3. Call the LLM with the context + question.
      4. Return the generated answer.
    """
    docs = get_relevant_docs(query)

    if not docs:
        return "I'm sorry, I don't have enough information to answer that question."

    context = build_context(docs)
    answer = chain.invoke({"context": context, "question": query})
    return answer
