from langchain_community.document_loaders import PyMuPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from fastapi import UploadFile
import tempfile


def uploadFile(file: UploadFile):
    with tempfile.NamedTemporaryFile(delete=False) as f:
        f.write(file.file.read())
        temp_file_path = f.name

    loader = PyMuPDFLoader(temp_file_path)
    docs = loader.load()

    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200, length_function=len, add_start_index=True)
    text_chunks = text_splitter.split_documents(docs)

    embeddings = HuggingFaceEmbeddings()
    vectorstore = FAISS.from_documents(text_chunks, embeddings)

    vectorstore.save_local("vector_files")
    return True
