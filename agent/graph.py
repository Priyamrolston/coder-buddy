from dotenv import load_dotenv

load_dotenv()

from langchain_core.globals import set_debug, set_verbose
from langchain_groq.chat_models import ChatGroq
from langgraph.constants import END
from langgraph.graph import StateGraph

from agent.prompts import *
from agent.states import *
from agent.tools import write_file, read_file

set_debug(False)
set_verbose(False)

llm = ChatGroq(model="openai/gpt-oss-120b", max_retries=5)

coder_llm = ChatGroq(
    model="openai/gpt-oss-120b",
    max_tokens=5000,
    reasoning_effort="low",
    max_retries=5,
)


def planner_agent(state: dict) -> dict:
    """Converts user prompt into a structured Plan."""
    user_prompt = state["user_prompt"]
    resp = llm.with_structured_output(Plan).invoke(
        planner_prompt(user_prompt)
    )
    if resp is None:
        raise ValueError("Planner did not return a valid response.")
    return {"plan": resp}


def architect_agent(state: dict) -> dict:
    """Creates TaskPlan from Plan."""
    plan: Plan = state["plan"]
    resp = llm.with_structured_output(TaskPlan).invoke(
        architect_prompt(plan=plan.model_dump_json())
    )
    if resp is None:
        raise ValueError("Architect did not return a valid response.")

    resp.plan = plan
    return {"task_plan": resp}


def coder_agent(state: dict) -> dict:
    """Writes one file per step."""
    coder_state: CoderState | None = state.get("coder_state")
    if coder_state is None:
        coder_state = CoderState(task_plan=state["task_plan"], current_step_idx=0)

    steps = coder_state.task_plan.implementation_steps
    if coder_state.current_step_idx >= len(steps):
        return {"coder_state": coder_state, "status": "DONE"}

    task = steps[coder_state.current_step_idx]
    existing = read_file.invoke({"path": task.filepath})

    resp = coder_llm.invoke([
        ("system", "You are a coder. Reply with only the complete, compact "
                   "file content. No explanations or markdown fences."),
        ("user", f"Task: {task.task_description}\n"
                 f"File: {task.filepath}\n"
                 f"Existing content:\n{existing}"),
    ])
    if resp.response_metadata.get("finish_reason") == "length":
        raise ValueError(f"{task.filepath} was cut off. Ask for a simpler app.")

    write_file.invoke({"path": task.filepath, "content": resp.content})
    print("Written:", task.filepath)

    coder_state.current_step_idx += 1
    return {"coder_state": coder_state}


graph = StateGraph(dict)

graph.add_node("planner", planner_agent)
graph.add_node("architect", architect_agent)
graph.add_node("coder", coder_agent)

graph.add_edge("planner", "architect")
graph.add_edge("architect", "coder")
graph.add_conditional_edges(
    "coder",
    lambda s: "END" if s.get("status") == "DONE" else "coder",
    {"END": END, "coder": "coder"}
)

graph.set_entry_point("planner")
agent = graph.compile()

if __name__ == "__main__":
    agent.invoke(
        {"user_prompt": "Build a colourful modern todo app in html css and js"},
        {"recursion_limit": 100},
    )
    print("Done! Check the generated_project folder.")