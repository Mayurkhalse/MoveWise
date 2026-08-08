from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from typing import List, Dict

router = APIRouter(prefix="/ws", tags=["WebSockets"])

class ConnectionManager:
    def __init__(self):
        self.active_connections: Dict[str, List[WebSocket]] = {}

    async def connect(self, trip_id: str, websocket: WebSocket):
        await websocket.accept()
        if trip_id not in self.active_connections:
            self.active_connections[trip_id] = []
        self.active_connections[trip_id].append(websocket)

    def disconnect(self, trip_id: str, websocket: WebSocket):
        if trip_id in self.active_connections:
            self.active_connections[trip_id].remove(websocket)
            if not self.active_connections[trip_id]:
                del self.active_connections[trip_id]

    async def broadcast_to_trip(self, trip_id: str, message: dict):
        if trip_id in self.active_connections:
            for connection in self.active_connections[trip_id]:
                try:
                    await connection.send_json(message)
                except Exception:
                    pass

manager = ConnectionManager()

@router.websocket("/safety/{trip_id}")
async def safety_websocket(websocket: WebSocket, trip_id: str):
    await manager.connect(trip_id, websocket)
    try:
        while True:
            # Wait for coordinates stream from client
            data = await websocket.receive_json()
            # Broadcast to all listeners on same trip (e.g. trusted contacts viewing the map)
            await manager.broadcast_to_trip(trip_id, {
                "sender": "driver_or_passenger",
                "coordinates": data.get("coordinates"), # [lng, lat]
                "eta_minutes": data.get("eta_minutes", 10),
                "timestamp": data.get("timestamp")
            })
    except WebSocketDisconnect:
        manager.disconnect(trip_id, websocket)
