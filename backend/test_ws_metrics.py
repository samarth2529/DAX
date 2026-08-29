import asyncio
import websockets
import json

async def test_ws():
    async with websockets.connect("ws://127.0.0.1:8000/ws") as ws:
        print("Connected.")
        while True:
            msg = await ws.recv()
            data = json.loads(msg)
            if data.get("type") == "SYSTEM_METRICS":
                print("Received metrics:", data)
                break
            else:
                print("Received other:", data)

if __name__ == "__main__":
    asyncio.run(test_ws())
