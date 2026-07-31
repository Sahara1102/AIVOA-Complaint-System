from fastapi import APIRouter
from pydantic import BaseModel

from app.services.ai_service import client

router = APIRouter()


class ChatRequest(BaseModel):
    question: str
    complaint: dict


@router.post("/chat")
async def chat(request: ChatRequest):

    prompt = f"""
You are an AI Quality Assurance Assistant.

Complaint Details:
{request.complaint}

User Question:
{request.question}

Answer clearly and professionally.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        temperature=0,
    )

    return {
        "answer": response.choices[0].message.content
    }