# 🤖 Coder Buddy – Agentic AI Coding Assistant

**An AI-powered multi-agent coding assistant that transforms natural-language instructions into complete, structured, multi-file software projects.**

Coder Buddy is an Agentic AI application designed to automate software development tasks using multiple specialized AI agents. It leverages **LangGraph** to coordinate a Planner, Architect, and Coder agent, enabling intelligent task planning, project architecture design, and code generation.

Powered by **GPT-OSS through Groq Cloud** and integrated using **LangChain**, Coder Buddy simplifies the development process by converting user requirements into organized, ready-to-use code projects.

---

## 🚀 Key Features

- **Multi-Agent Architecture:** Uses specialized AI agents to handle different stages of software development.
- **Intelligent Planning:** The Planner Agent understands user requirements and creates a structured development plan.
- **Architecture Design:** The Architect Agent determines project structure, components, and file organization.
- **Automated Code Generation:** The Coder Agent generates code across multiple files based on the architecture and development plan.
- **LangGraph Orchestration:** Coordinates agent execution and manages the workflow between specialized agents.
- **LLM Integration:** Uses the GPT-OSS model through Groq Cloud for AI-powered reasoning and code generation.
- **Natural Language Input:** Allows users to describe their software requirements using simple natural-language prompts.
- **Multi-File Project Generation:** Generates structured projects instead of producing isolated code snippets.

---

## 🧠 System Architecture

Coder Buddy follows a multi-agent workflow in which each agent has a specific responsibility.

### Agent Workflow

```mermaid
flowchart TD
    A["User Prompt"] --> B["Planner Agent"]
    B --> C["Architect Agent"]
    C --> D["Coder Agent"]
    D --> E["Generated Project"]
    
    B -.-> F["LangGraph Orchestration"]
    C -.-> F
    D -.-> F
```

### 1. Planner Agent
- Analyzes the user's natural-language requirements.
- Understands the objectives and expected functionality.
- Breaks down the task into smaller, manageable steps.
- Creates a structured implementation plan.

### 2. Architect Agent
- Analyzes the development plan.
- Designs the overall software architecture.
- Determines the required files and folders.
- Defines the responsibilities of different project components.

### 3. Coder Agent
- Uses the architecture and implementation plan.
- Generates source code for individual files.
- Creates a structured, multi-file project.
- Converts the planned solution into working code.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Core programming language |
| LangChain | LLM integration and interaction |
| LangGraph | Multi-agent workflow orchestration |
| GPT-OSS | Large Language Model |
| Groq Cloud | Fast LLM inference |
| Agentic AI | Autonomous task planning and execution |

---

## 💡 How It Works

1. The user enters a natural-language prompt describing the application they want to build.
2. The Planner Agent analyzes the requirements and generates an implementation plan.
3. The Architect Agent converts the plan into a structured project architecture.
4. The Coder Agent generates the required code files.
5. LangGraph coordinates the workflow and manages communication between agents.
6. The final output is a structured, multi-file software project.

---


## 👨‍💻 Author

**Priyam Rolston**

- GitHub: [@Priyamrolston](https://github.com/Priyamrolston)

---

## ⭐ Support

If you find this project interesting or useful, consider giving the repository a ⭐ on GitHub!

**Built with Python, LangChain, LangGraph, GPT-OSS, and Groq Cloud.**
