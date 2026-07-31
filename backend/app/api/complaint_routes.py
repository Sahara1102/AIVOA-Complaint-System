from fastapi import UploadFile, File, APIRouter, Depends, Body
from sqlalchemy.orm import Session

import os
import json

from app.database.database import get_db
from app.models.complaint import Complaint
from app.schemas.complaint_schema import ComplaintCreate

from app.utils.pdf_reader import read_pdf
from app.langgraph.graph import complaint_graph

router = APIRouter()


# -----------------------------
# Save Complaint
# -----------------------------
@router.post("/complaints")
def create_complaint(
    complaint: ComplaintCreate,
    db: Session = Depends(get_db)
):
    new_complaint = Complaint(
        complaint_source=complaint.complaint_source,
        customer_name=complaint.customer_name,
        product_name=complaint.product_name,
        product_strength=complaint.product_strength,
        batch_number=complaint.batch_number,
        manufacturing_date=complaint.manufacturing_date,
        expiry_date=complaint.expiry_date,
        quantity_affected=complaint.quantity_affected,
        complaint_type=complaint.complaint_type,
        complaint_date=complaint.complaint_date,
        complaint_description=complaint.complaint_description,
        severity=complaint.severity,
        priority=complaint.priority,
        ai_summary=complaint.ai_summary,
        ai_risk=complaint.ai_risk,
    )

    db.add(new_complaint)
    db.commit()
    db.refresh(new_complaint)

    return {
        "message": "Complaint Saved Successfully",
        "id": new_complaint.id,
    }


# -----------------------------
# Upload PDF
# -----------------------------
@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    os.makedirs("uploads", exist_ok=True)

    file_path = f"uploads/{file.filename}"

    with open(file_path, "wb") as f:
        f.write(await file.read())

    text = read_pdf(file_path)

    result = complaint_graph.invoke(
        {
            "complaint_text": text
        }
    )

    ai_response = result["result"]

    try:
        return json.loads(ai_response)
    except:
        return {
            "raw_response": ai_response
        }


# -----------------------------
# Extract Complaint From Text
# -----------------------------
@router.post("/extract-text")
def extract_text(data: dict = Body(...)):

    text = data.get("text", "")

    result = complaint_graph.invoke(
        {
            "complaint_text": text
        }
    )

    ai_response = result["result"]

    try:
        return json.loads(ai_response)
    except:
        return {
            "raw_response": ai_response
        }