# main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router
from app.api import routes as _routes_module
from contextlib import asynccontextmanager
import asyncio

async def _uptime_task():
    """Increment uptime every second when system is running."""
    while True:
        await asyncio.sleep(1)
        if _routes_module._state.get("systemRunning"):
            _routes_module._state["uptime"] += 1

@asynccontextmanager
async def lifespan(app: FastAPI):
    task = asyncio.create_task(_uptime_task())
    yield
    task.cancel()

app = FastAPI(
    title="Bottle Filling API",
    description="ESP32 → InfluxDB → Next.js dashboard",
    version="2.0.0",
    lifespan=lifespan,
)

# CORS — allows Next.js frontend (and ESP32) to reach the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)