import asyncio
import json
from datetime import datetime
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

# DAX Modules
from ai_brain import AIBrain
from web_controller import handle_web_intent
from system_controller import handle_system_intent
from hardware_monitor import get_system_metrics
from vision_engine import vision
from dictation_service import dictation_service

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

async def broadcast_system_metrics():
    while True:
        try:
            metrics = await get_system_metrics()
            await manager.send_state_update({
                "type": "SYSTEM_METRICS",
                "data": metrics
            })
        except Exception as e:
            print(f"Error broadcasting metrics: {e}")
        await asyncio.sleep(1)

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(broadcast_system_metrics())
    dictation_service.start_service()
    
    # Automatically start Live Agent mode on boot
    from live_agent_controller import live_agent
    asyncio.create_task(live_agent.start_live_agent())

class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
        print("Frontend UI Connected")

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)
        print("Frontend UI Disconnected")

    async def send_state_update(self, state: dict):
        for connection in self.active_connections:
            await connection.send_text(json.dumps(state))

manager = ConnectionManager()
brain = AIBrain()

async def process_user_command(command_text: str):
    """Core intelligence loop for DAX processing a request."""
    # 1. UI: Transition to THINKING
    await manager.send_state_update({"type": "STATUS_UPDATE", "status": "THINKING"})
    
    # 2. INTENT: Parse natural language via AI Brain
    intent = brain.parse_intent(command_text)
    module = intent.get("module")
    action = intent.get("action")
    target = intent.get("target")
    
    response = ""
    
    # 3. EXECUTION: Route to appropriate controller
    try:
        if module == "web":
            response = handle_web_intent(action, target)
        elif module == "system":
            response = handle_system_intent(action, target)
        elif module == "vision":
            if action == "read_screen":
                ocr_text = vision.read_on_screen_text()
                if not ocr_text:
                    response = "I couldn't read any text on the screen."
                else:
                    # Summarize or just state it
                    response = f"I found the following text on screen: {ocr_text[:500]}..."
            elif action == "webcam":
                cam_status = vision.analyze_webcam()
                response = cam_status
        elif module == "macro":
            if action == "dev_session":
                # Simulated chaining
                handle_system_intent("launch", "vscode")
                handle_system_intent("launch", "chrome")
                handle_system_intent("wifi", "on")
                response = "Development session initiated. Launching VS Code, opening Chrome, and ensuring network is active."
        elif module == "core":
            if action == "time":
                current_time = datetime.now().strftime("%I:%M %p")
                response = f"The current time is {current_time}."
            elif action == "identity":
                response = brain.get_chat_response("identity")
            elif action == "live_agent":
                from live_agent_controller import live_agent
                if not live_agent.is_running:
                    asyncio.create_task(live_agent.start_live_agent())
                    response = "Activating Live Agent Mode. Real-time audio stream connected."
                else:
                    response = "Live Agent Mode is already active."
        else:
            response = brain.get_chat_response(command_text)
    except Exception as e:
        response = f"I encountered an error executing that directive. {str(e)}"
        
    # 4. UI: Update transcript (voice output handled by Live Agent)
    await manager.send_state_update({"type": "STATUS_UPDATE", "status": "SPEAKING"})
    await manager.send_state_update({"type": "TRANSCRIPT_UPDATE", "text": response})
    
    await asyncio.sleep(2.0)
    await manager.send_state_update({"type": "STATUS_UPDATE", "status": "IDLE"})


@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        await manager.send_state_update({"type": "STATUS_UPDATE", "status": "IDLE"})
        current_hour = datetime.now().hour
        greeting_time = "Good evening" if current_hour >= 17 else "Good afternoon" if current_hour >= 12 else "Good morning"
        greeting = f"{greeting_time}, Samarth. Neural core synchronized. All systems are operational. It's good to have you back. How may I assist you?"
        await manager.send_state_update({"type": "TRANSCRIPT_UPDATE", "text": greeting})
        
        while True:
            data = await websocket.receive_text()
            try:
                message = json.loads(data)
                print(f"Received from UI: {message}", flush=True)
                
                if message.get("type") == "USER_COMMAND":
                    # Process asynchronously so we don't block the WebSocket loop
                    asyncio.create_task(process_user_command(message.get("text", "")))
            except Exception as e:
                print(f"Error processing websocket message: {e}", flush=True)
            
    except WebSocketDisconnect:
        manager.disconnect(websocket)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
