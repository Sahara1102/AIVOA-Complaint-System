from groq import Groq
import os
from dotenv import load_dotenv

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def extract_complaint(text: str):

    prompt = f"""
You are an AI Quality Management Assistant for Pharmaceutical Manufacturing.

Extract the complaint information and return ONLY valid JSON.

Use exactly these fields:

complaint_source
customer_name
product_name
product_strength
batch_number
manufacturing_date
expiry_date
quantity_affected
complaint_type
complaint_date
complaint_description
severity
priority
ai_summary
ai_risk

IMPORTANT RULES:

1. Return ONLY JSON.
2. Do not include markdown.
3. If any field is missing, return null.
4. Dates must be in YYYY-MM-DD format.
5. Severity MUST be one of:
   - Low
   - Medium
   - High
   - Critical
   Never use "Moderate".
6. Priority MUST be one of:
   - Low
   - Medium
   - High
   - Urgent

Complaint:

{text}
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

    return response.choices[0].message.content