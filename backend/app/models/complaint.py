from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import Date
from sqlalchemy import DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)

    complaint_source = Column(String(100))
    customer_name = Column(String(255))

    product_name = Column(String(255))
    product_strength = Column(String(100))

    batch_number = Column(String(100))

    manufacturing_date = Column(Date)
    expiry_date = Column(Date)

    quantity_affected = Column(String(100))

    complaint_type = Column(String(200))

    complaint_date = Column(Date)

    complaint_description = Column(Text)

    severity = Column(String(50))

    priority = Column(String(50))

    ai_summary = Column(Text)

    ai_risk = Column(String(100))

    created_at = Column(DateTime(timezone=True), server_default=func.now())