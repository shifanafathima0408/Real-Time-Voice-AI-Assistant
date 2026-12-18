
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from src.llm_handler import generate_response

app = FastAPI(title="Real-Time Voice AI Assistant")

# Allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def home():
    return {"message": "Voice AI Assistant API is running!"}

@app.get("/test")
def test():
    return {"status": "success"}

@app.post("/chat")
def chat(request: ChatRequest):
    response = generate_response(request.message)

    return {
        "user_message": request.message,
        "ai_response": response
    }
