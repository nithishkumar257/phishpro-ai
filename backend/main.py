from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import analyze

app = FastAPI(title="PhishGuard AI Backend", version="1.0.0")

# Allow CORS for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze.router, prefix="/api")

@app.get("/api/health")
def health_check():
    return {"status": "online", "model_version": "v2.4.1"}
