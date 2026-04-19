from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import ChatMessage, InteractionLog
from agent import crm_agent
from langchain_core.messages import HumanMessage

app = FastAPI()

# Allow React frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/chat")
async def chat_with_agent(payload: ChatMessage):
    # Initialize state with current UI form data
    initial_state = {
        "messages": [HumanMessage(content=payload.message)],
        "form_data": payload.current_state.dict()
    }
    
    # Run LangGraph Agent
    result = crm_agent.invoke(initial_state)
    
    return {
        "reply": "I've updated the form based on your input.",
        "updated_form": result["form_data"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)