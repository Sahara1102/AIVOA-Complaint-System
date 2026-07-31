from app.api.complaint_routes import router as complaint_router
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.chat_routes import router as chat_router
from app.database.database import engine
from app.database.database import Base

from app.models.complaint import Complaint

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AIVOA Complaint Management API",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(complaint_router)
app.include_router(chat_router)
@app.get("/")
def home():
    return {
        "message": "AIVOA Complaint Management API Running"
    }