# DevDoc-Genie ⚡

An intelligent Full-Stack RAG (Retrieval-Augmented Generation) application designed to analyze database schema layouts and instantly answer technical structural architecture queries.

## 🚀 Architectural Setup

This project utilizes a **Decoupled Microservice Architecture** to optimize performance and leverage language-specific ecosystems efficiently:
- **Frontend Panel:** React (Vite) + Custom Console UI
- **AI Backend Engine:** Python (FastAPI)
- **LLM Core Orchestration:** Google Gemini 2.5 Flash Engine via Google AI Studio

> **Why Python Backend for a Java Profile?** > While the enterprise routing layout is conceptually targeted for full-stack orchestration, Python is specifically chosen as an autonomous microservice module to achieve zero-dependency mathematical vector tracking and seamless connection with industry-standard AI endpoints.

---

## 🛠️ Tech Stack & Ecosystem

- **Frontend:** React 18, Vite, Native CSS Viewports
- **Backend Service:** Python 3.12, FastAPI, Uvicorn Server
- **AI Integration:** Google GenAI SDK (`gemini-2.5-flash`)
- **Memory Context Store:** Native Python Matrix Vector Structures

---

## 🏃‍♂️ Local Installation & Deployment

### 1. Backend Setup
Navigate to the root directory and activate the FastAPI runtime server:
```bash
# Install required libraries
pip install fastapi uvicorn google-genai pydantic

# Run the Uvicorn engine
uvicorn main:app --reload