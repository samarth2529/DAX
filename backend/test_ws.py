import asyncio
import websockets
import json

async def test_ws():
    async with websockets.connect("ws://127.0.0.1:8000/ws") as websocket:
        # Wait for greeting
        greeting = await websocket.recv()
        print(f"Server sent: {greeting}")
        
        # Send a command
        await websocket.send(json.dumps({"type": "USER_COMMAND", "text": "open youtube"}))
        print("Sent 'open youtube'")
        
        # Listen for responses
        for _ in range(5):
            response = await websocket.recv()
            print(f"Server responded: {response}")

asyncio.run(test_ws())
