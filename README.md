# 🤖 AI Software Development Team

> **A full-stack Agentic AI platform that simulates a real-world software development company using multiple AI agents.**

AI Software Development Team demonstrates how multiple specialized AI agents collaborate to automate the complete software development lifecycle—from gathering requirements to generating code, testing, reviewing, and documenting a project.

Instead of relying on a single Large Language Model (LLM), this application orchestrates multiple AI agents, each responsible for a dedicated software engineering role, creating a realistic AI-powered software delivery pipeline.

---

## 🚀 Features

- 🤖 Multi-Agent AI Architecture
- 📋 Project Manager Agent
- 🏗️ Software Architect Agent
- 💻 Frontend Developer Agent
- ⚙️ Backend Developer Agent
- 🗄️ Database Engineer Agent
- 🧪 QA Testing Agent
- 🔍 Code Review Agent
- 📚 Documentation Agent
- 📊 Live Pipeline Progress
- 📝 Real-Time Agent Logs
- 📁 Generated File Explorer
- 🌙 Modern Responsive Dark UI
- ⚡ Mock AI Mode for Local Development
- 🔑 Anthropic Claude API Support

---

# 🏗️ Architecture

```
                User Prompt
                     │
                     ▼
        Project Manager Agent
                     │
                     ▼
        Software Architect Agent
                     │
                     ▼
     ┌──────────┬───────────┬──────────┐
     ▼          ▼           ▼
Frontend     Backend     Database
Developer    Developer    Engineer
     └──────────┴───────────┘
                     │
                     ▼
              QA Testing Agent
                     │
                     ▼
            Code Review Agent
                     │
                     ▼
        Documentation Agent
                     │
                     ▼
             Final Project Output
```

---

# 🖥️ User Interface

The application provides a modern dashboard where users can submit a software idea and watch AI agents collaborate in real time.

### Dashboard

- Submit Project Idea
- Pipeline Progress
- Live Agent Status
- Real-Time Logs
- Generated Files
- Project History
- Dark Mode Interface

---

# 🛠️ Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS

## Backend

- Node.js
- Express.js
- TypeScript

## AI

- Anthropic Claude API
- Prompt Engineering
- Multi-Agent Workflow

## Tools

- npm
- Git
- REST APIs

---

# 📂 Project Structure

```
AI-Software-Development-Team
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── agents
│   ├── src
│   ├── package.json
│   └── .env.example
│
├── package.json
└── README.md
```

---

# ⚙️ Getting Started

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/chakrabortyabhisek/AI-Software-Development-Team.git
cd AI-Software-Development-Team
```

---

## 2️⃣ Install Dependencies

### Client

```bash
cd client
npm install
```

### Server

```bash
cd ../server
npm install
```

---

## 3️⃣ Configure Environment Variables

Copy the example environment file.

Linux / macOS

```bash
cp server/.env.example server/.env
```

Windows PowerShell

```powershell
Copy-Item server/.env.example server/.env
```

---

## 4️⃣ Run the Application

From the project root directory:

```bash
npm run dev
```

---

# 🌐 Local Development URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:3000 |
| Health Check *(if implemented)* | http://localhost:3000/ |

---

# 🔑 Environment Variables

### Mock Mode (No API Key Required)

```env
USE_MOCK_LLM=true
```

### Claude API Mode

```env
ANTHROPIC_API_KEY=your_api_key
USE_MOCK_LLM=false
```

---

# 📦 Production Build

Run the following command from the project root:

```bash
npm run build
```

---

# 📈 Workflow

1. User submits a software idea.
2. Project Manager analyzes requirements.
3. Software Architect designs the system.
4. Frontend, Backend, and Database agents work in parallel.
5. QA Agent validates the generated solution.
6. Code Review Agent improves quality and performance.
7. Documentation Agent generates project documentation.
8. Final deliverables are displayed in the dashboard.

---

# 🎯 Learning Outcomes

- Agentic AI
- Multi-Agent Systems
- Prompt Engineering
- AI Workflow Orchestration
- Full-Stack Development
- REST API Design
- Modern React UI Development
- Express.js Backend Development

---

# 🚀 Future Enhancements

- LangGraph Integration
- Long-Term Memory
- RAG Support
- Docker Deployment
- User Authentication
- Team Collaboration
- Export Generated Projects
- CI/CD Pipeline
- Deployment on Render

---

# 🤝 Contributing

Contributions are welcome! Feel free to fork the repository, open issues, or submit pull requests to improve the project.

---

# 📄 License

This project is developed for educational and portfolio purposes to demonstrate modern **Agentic AI**, **Multi-Agent Collaboration**, and **AI-powered Software Engineering**.
