from langgraph.graph import StateGraph, END

from app.langgraph.state import ComplaintState
from app.services.ai_service import extract_complaint


def extract_node(state: ComplaintState):
    print("========== LANGGRAPH NODE EXECUTED ==========")
    result = extract_complaint(
        state["complaint_text"]
    )

    return {
        "result": result
    }


workflow = StateGraph(ComplaintState)

workflow.add_node(
    "extract",
    extract_node,
)

workflow.set_entry_point("extract")

workflow.add_edge(
    "extract",
    END,
)

complaint_graph = workflow.compile()