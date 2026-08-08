from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.db.mongo_client import MongoClientManager
from app.db.indexes import create_indexes
from app.config import settings

# Import routers
from app.modules.auth.router import router as auth_router
from app.modules.users.router import router as users_router
from app.modules.commute.trip_planner.router import router as trips_router
from app.modules.commute.carpool_matching.router import router as matches_router
from app.modules.commute.recurring_commute.router import router as recurring_router
from app.modules.commute.corporate.router import router as corporate_router
from app.modules.commute.wallet.router import router as wallet_router
from app.modules.freight.fleet.router import router as fleet_router
from app.modules.freight.loads.router import router as loads_router
from app.modules.freight.empty_legs.router import router as empty_legs_router
from app.modules.freight.matching.router import router as freight_matching_router
from app.modules.freight.booking.router import router as booking_router
from app.modules.safety.router import router as safety_router
from app.modules.safety.websocket import router as ws_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize DB connection on startup
    MongoClientManager.get_client()
    # Create indexes dynamically
    await create_indexes()
    yield
    # Close DB connection on shutdown
    MongoClientManager.close_client()

app = FastAPI(
    title="MoveWise - Technical Mobility Platform",
    description="Backend API services supporting Passenger commutes & Freight matches",
    version="1.0.0",
    lifespan=lifespan
)

# CORS setup
allowed_origins = [origin.strip() for origin in settings.CORS_ALLOWED_ORIGINS.split(",")]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(auth_router)
app.include_router(users_router)
app.include_router(trips_router)
app.include_router(matches_router)
app.include_router(recurring_router)
app.include_router(corporate_router)
app.include_router(wallet_router)
app.include_router(fleet_router)
app.include_router(loads_router)
app.include_router(empty_legs_router)
app.include_router(freight_matching_router)
app.include_router(booking_router)
app.include_router(safety_router)
app.include_router(ws_router)

@app.get("/")
async def root():
    return {
        "app": "MoveWise",
        "status": "healthy",
        "description": "One-Stop Commute & Freight Operations Platform APIs"
    }
