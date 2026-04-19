from pydantic import BaseModel
from typing import Optional, List

class InteractionLog(BaseModel):
    hcp_name: Optional[str] = ""
    interaction_type: Optional[str] = "Meeting"
    date: Optional[str] = ""
    time: Optional[str] = ""
    topics: Optional[str] = ""
    sentiment: Optional[str] = "Neutral"
    outcomes: Optional[str] = ""

class ChatMessage(BaseModel):
    message: str
    current_state: InteractionLog