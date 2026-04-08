import websockets
import asyncio

async def test():
    uri = "ws://127.0.0.1:8000/ws"

    async with websockets.connect(uri) as websocket:
        print("Connected to WebSocket!")

        # Send a dummy byte frame (not real image)
        await websocket.send(b"test-data")

        response = await websocket.recv()
        print("Response:", response)

asyncio.run(test())
