from fastapi import FastAPI
from datetime import datetime, timezone

app = FastAPI(
    title="NetScope API",
    description="Kubernetes Network Observability and Security Platform",
    version="0.1.0",
)


@app.get("/")
async def root():
    return {
        "service": "NetScope API",
        "version": "0.1.0",
        "message": "Network observability platform is running",
    }


@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


@app.get("/api/v1/status")
async def status():
    return {
        "platform": "NetScope",
        "component": "backend",
        "status": "operational",
    }
