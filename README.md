# AI-First CRM HCP Module

## Setup Instructions

### 1. Backend Setup (FastAPI & LangGraph)
1. Open a terminal and navigate to the `backend` folder.
2. Install dependencies: `pip install fastapi uvicorn pydantic langgraph langchain-groq python-dotenv cors`
3. Add your Groq API key to the `.env` file.
4. Start the server: `python -m uvicorn main:app --reload`

### 2. Frontend Setup (React & Redux)
1. Open a second terminal and navigate to the `frontend` folder.
2. Install dependencies: `npm install`
3. Start the application: `npm start`
4. The application will open at `http://localhost:3000`.

## LangGraph AI Agent & Tools (Theory Task)

**The Role of the LangGraph Agent:**
In this CRM module, the LangGraph agent acts as the central cognitive orchestrator. It translates unstructured field data into structured database operations, maintains conversation state, classifies user intent, and extracts vital entities like HCP names and sentiment to instantly update the React UI.

**Five LangGraph Tools:**
1. **Log Interaction:** Captures unstructured input from the chat, extracts relevant entities, and structures them to populate the CRM log schema.
2. **Edit Interaction:** Allows the user to modify previously logged data using conversational commands without overwriting correct existing information.
3. **Fetch HCP Context:** Retrieves historical data and profile information about an HCP to prepare the rep for a meeting.
4. **Schedule Follow-Up Action:** Automates the creation of tasks or calendar events based on interaction outcomes.
5. **Material & Sample Inventory Lookup:** Searches the internal repository of approved marketing materials and available drug samples to attach to the log.