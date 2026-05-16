from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai
from google.genai import types

app = FastAPI()

# Enable React Frontend to communicate safely
# FIXED: Changed allow_origins to ["*"] to support port 5175 and remove cross-origin blocks
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# REPLACEMENT: Put your actual Free Google AI Studio API Key string right here!
client = genai.Client(api_key="AIzaSyBTSaC1WY2z1LDOeMtMNCK3ReZoIrVJHz0")

# Global Python List to store our custom document chunks natively
DB_DOCUMENTS = []

class SchemaUpload(BaseModel):
    raw_sql: str

@app.post("/api/devdoc/upload")
async def upload_schema(data: SchemaUpload):
    global DB_DOCUMENTS
    DB_DOCUMENTS = [] # Clear memory matrix storage
    
    # Chunking: Split raw text by standard table definitions cleanly
    raw_chunks = data.raw_sql.split("CREATE TABLE")
    clean_chunks = ["CREATE TABLE " + chunk.strip() for chunk in raw_chunks if chunk.strip()]
    
    # Store text layout cleanly in memory strings
    DB_DOCUMENTS = clean_chunks
    return {"message": "Database layout indexed inside Gemini Content Stream Layer!"}

@app.get("/api/devdoc/chat")
async def ask_genie(prompt: str):
    global DB_DOCUMENTS
    if not DB_DOCUMENTS:
        return "Please upload and index a schema design configuration script first."
        
    # Combine chunks as local grounding data context matrix strings
    context_text = "\n\n".join(DB_DOCUMENTS)
    
    # Safe System Grounding Prompt
    system_instruction = (
        "You are an expert system database engineer. Use the provided database schema context "
        f"to accurately answer the developer's prompt.\n\nContext:\n{context_text}"
    )
    
    # Call Gemini Flash 2.0 (Fast, accurate, and completely free)
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=0.3
        )
    )
    
    return response.text