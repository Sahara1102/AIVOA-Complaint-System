from pydantic import BaseModel
from datetime import date
from typing import Optional


class ComplaintCreate(BaseModel):
    complaint_source: str
    customer_name: str

    product_name: str
    product_strength: str

    batch_number: str

    manufacturing_date: Optional[date] = None
    expiry_date: Optional[date] = None

    quantity_affected: str

    complaint_type: str

    complaint_date: Optional[date] = None

    complaint_description: str

    severity: str

    priority: str

    ai_summary: Optional[str] = ""

    ai_risk: Optional[str] = ""

    class Config:
        from_attributes = True