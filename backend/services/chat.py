from langchain_community.vectorstores import FAISS
from langchain_community.embeddings import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings()
store = FAISS.load_local(
    folder_path="vector_files",
    embeddings=embeddings,
    allow_dangerous_deserialization=True
)


def get_relevant_docs(query):
    docs = store.similarity_search(query, k=3)
    return docs

def generate_answer(query):
    docs = get_relevant_docs(query)
    answer = "\n\n============End Record============\n\n==============Record============\n".join([doc.page_content for doc in docs])
    return answer
