import os
from typing import TypedDict
from langgraph.graph import StateGraph, END
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_groq import ChatGroq
import json
from dotenv import load_dotenv

# This is the new part that finds your .env file!
load_dotenv()

# Initialize Groq Model
llm = ChatGroq(model="llama-3.3-70b-versatile", temperature=0)

# Define LangGraph State
class AgentState(TypedDict):
    messages: list
    form_data: dict

def process_chat(state: AgentState):
    messages = state['messages']
    current_form = state['form_data']
    
    system_prompt = f"""
    You are an AI assistant helping a medical sales rep log an interaction with an HCP.
    Current Form State: {json.dumps(current_form)}
    
    Extract any new information from the user's latest message and update the form state.
    Return ONLY a valid JSON object representing the updated form fields.
    Fields allowed: hcp_name, date, time, topics, sentiment, outcomes.
    """
    
    response = llm.invoke([SystemMessage(content=system_prompt)] + messages)
    
    try:
        updated_data = json.loads(response.content)
        new_form_data = {**current_form, **updated_data}
    except json.JSONDecodeError:
        new_form_data = current_form 
        
    return {"messages": [response], "form_data": new_form_data}

workflow = StateGraph(AgentState)
workflow.add_node("process", process_chat)
workflow.set_entry_point("process")
workflow.add_edge("process", END)

crm_agent = workflow.compile()