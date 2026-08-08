from bson import ObjectId
from datetime import datetime, timezone, timedelta
from app.modules.commute.trip_planner.schemas import GeoPoint
from typing import List

def generate_mock_legs(origin: GeoPoint, destination: GeoPoint, start_time: datetime) -> List[dict]:
    o_lng, o_lat = origin.coordinates
    d_lng, d_lat = destination.coordinates

    m1_lng = o_lng + (d_lng - o_lng) * 0.1
    m1_lat = o_lat + (d_lat - o_lat) * 0.1

    m2_lng = o_lng + (d_lng - o_lng) * 0.8
    m2_lat = o_lat + (d_lat - o_lat) * 0.8

    t1 = start_time
    t2 = t1 + timedelta(minutes=5)
    t3 = t2 + timedelta(minutes=18)
    t4 = t3 + timedelta(minutes=15)

    legs = [
        {
            "mode": "walk",
            "start_point": {"type": "Point", "coordinates": [o_lng, o_lat]},
            "end_point": {"type": "Point", "coordinates": [m1_lng, m1_lat]},
            "start_time": t1,
            "end_time": t2,
            "gtfs_route_id": None,
            "estimated_cost": 0.0
        },
        {
            "mode": "metro",
            "start_point": {"type": "Point", "coordinates": [m1_lng, m1_lat]},
            "end_point": {"type": "Point", "coordinates": [m2_lng, m2_lat]},
            "start_time": t2,
            "end_time": t3,
            "gtfs_route_id": "METRO-LINE-1",
            "estimated_cost": 30.0
        },
        {
            "mode": "carpool",
            "start_point": {"type": "Point", "coordinates": [m2_lng, m2_lat]},
            "end_point": {"type": "Point", "coordinates": [d_lng, d_lat]},
            "start_time": t3,
            "end_time": t4,
            "gtfs_route_id": None,
            "estimated_cost": 65.0
        }
    ]
    return legs

async def create_trip_service(db, user_id: str, req):
    legs = generate_mock_legs(req.origin, req.destination, req.preferred_start_time)
    trip_data = {
        "user_id": ObjectId(user_id),
        "origin": req.origin.dict(),
        "destination": req.destination.dict(),
        "legs": legs,
        "status": "planned",
        "created_at": datetime.now(timezone.utc)
    }
    res = await db.trips.insert_one(trip_data)
    trip = await db.trips.find_one({"_id": res.inserted_id})
    return format_trip(trip)

async def get_trips_service(db, user_id: str):
    trips = await db.trips.find({"user_id": ObjectId(user_id)}).to_list(100)
    return [format_trip(t) for t in trips]

async def get_trip_by_id(db, trip_id: str, user_id: str):
    trip = await db.trips.find_one({"_id": ObjectId(trip_id), "user_id": ObjectId(user_id)})
    if not trip:
        return None
    return format_trip(trip)

def format_trip(trip):
    trip["id"] = str(trip["_id"])
    trip["user_id"] = str(trip["user_id"])
    del trip["_id"]
    return trip
