# 🤖 Physical AI & Humanoid Robotics Course

> **AI-Native Robotics Education Platform** | Learn Physical AI from Zero to Autonomous Humanoid

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://your-demo-url.vercel.app)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Powered by Gemini](https://img.shields.io/badge/AI-Gemini%202.5%20Pro-orange)](https://ai.google.dev/)

## 🌟 Overview

A comprehensive, **AI-powered** robotics education platform featuring a complete textbook (17 chapters), intelligent RAG chatbot, interactive 3D robot avatar, and automatic progress tracking. Built for the **Panaversity Physical AI Hackathon**.

### ✨ Key Features

- 📚 **17-Chapter Textbook** - From Python basics to autonomous humanoid robots
- 🤖 **AI Tutor Chatbot** - Gemini-powered RAG for contextual answers
- 🎯 **Auto Progress Tracking** - Tracks time spent + scroll depth
- 🧠 **3D Robot Avatar** - Interactive Three.js space creature
- 🏆 **6 Learning Modules** - Foundations → ROS 2 → Simulation → AI → VLA → Capstone
- 🔐 **User Accounts** - Personalized learning journey
- 🌓 **Dark Mode** - Optimized for late-night learning

---

## 🎥 Demo

**[Watch Demo Video](YOUR_YOUTUBE_LINK)** (3 min)

![Homepage](docs/static/img/screenshot-homepage.png)
*Modern, gradient-themed homepage with 6 interactive module cards*

![Chatbot](docs/static/img/screenshot-chatbot.png)
*WhatsApp-style AI chatbot with grounded responses and source citations*

![Progress Tracker](docs/static/img/screenshot-progress.png)
*Visual progress tracking with circular indicator and module breakdowns*

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Python 3.10+
- Gemini API Key ([Get one here](https://ai.google.dev/))
- Qdrant Cloud account ([Free tier](https://qdrant.tech/))

### Installation

```bash
# Clone repository
git clone https://github.com/QasimHusnain/hakathon-I
cd hakathon-I/ai-startup-book

# Install dependencies
npm install
cd api && pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your API keys
```

### Environment Variables

Create `.env` file:
```env
GEMINI_API_KEY=your_gemini_api_key_here
QDRANT_URL=your_qdrant_url_here
QDRANT_API_KEY=your_qdrant_api_key_here
```

### Run Locally

```bash
# Terminal 1: Start backend (FastAPI)
cd api
python main.py
# Runs on http://localhost:8001

# Terminal 2: Ingest course data (one-time)
python api/ingest_data.py

# Terminal 3: Start frontend (Docusaurus)
npm start
# Runs on http://localhost:3000
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│          Docusaurus Frontend (React)        │
│  ┌──────────┐ ┌──────────┐ ┌─────────────┐ │
│  │ 3D Avatar│ │ Chatbot  │ │  Progress   │ │
│  │ Three.js │ │ WhatsApp │ │  Tracker    │ │
│  └──────────┘ └──────────┘ └─────────────┘ │
└─────────────────┬───────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│        FastAPI Backend (Python)             │
│  ┌──────────────┐  ┌────────────────────┐  │
│  │ RAG Pipeline │  │ Gemini 2.5 Pro LLM │  │
│  │ Qdrant VectorDB│ Smart Chunking    │  │
│  └──────────────┘  └────────────────────┘  │
└─────────────────────────────────────────────┘
```

---

## 📖 Course Content

### Module 1: Foundations (Chapters 1-3)
- Introduction to Physical AI
- Programming Foundations (Python, NumPy, OOP)
- Mathematics for Robotics (Vectors, Matrices, Kinematics)

### Module 2: ROS 2 - The Robotic Nervous System (Chapters 4-6)
- ROS 2 Architecture & Philosophy
- Building Robot Behaviors (Services, Actions, Parameters)
- Robot Modeling with URDF

### Module 3: Digital Twin & Simulation (Chapters 7-9)
- Gazebo Simulation
- Unity Integration
- NVIDIA Isaac Sim

### Module 4: AI-Powered Perception (Chapters 10-12)
- Computer Vision (YOLO, Depth Estimation)
- SLAM and Navigation (RTAB-Map, Nav2)
- Reinforcement Learning (Isaac Gym, Stable-Baselines3)

### Module 5: Vision-Language-Action (Chapters 13-15)
- VLA Models (RT-1, RT-2)
- LLM-Powered Cognitive Planning
- Voice Command Integration (Whisper)

### Module 6: Capstone Project (Chapters 16-17)
- Humanoid Robot Design (Bipedal Locomotion)
- Autonomous Humanoid Integration Project

---

## 🛠️ Tech Stack

### Frontend
- **Docusaurus 3.9** - Documentation framework
- **React 18** - UI components
- **Three.js** - 3D avatar rendering
- **TypeScript** - Type safety

### Backend
- **FastAPI** - Python web framework
- **Gemini 2.5 Pro** - LLM for RAG
- **Qdrant** - Vector database
- **LangChain** - Text splitting & chunking

### AI Features
- **RAG (Retrieval-Augmented Generation)** - Grounded responses
- **Smart Chunking** - Recursive character splitting (1000 chars, 200 overlap)
- **Semantic Search** - Vector similarity with Qdrant
- **Guardrails** - Input validation, relevance checking, mandatory citations

---

## 🎯 Key Features Deep Dive

### 1. **AI-Powered RAG Chatbot**
- Uses Gemini 2.5 Pro with strict grounding
- Mandatory source citations
- Relevance confidence scoring
- Context-aware answers from 17 chapters

### 2. **Automatic Progress Tracking**
- Detects chapter visits
- Tracks time spent (1 min threshold)
- Monitors scroll depth (90% threshold)
- Saves progress in localStorage
- Visual circular progress indicator

### 3. **3D Robot Avatar**
- Cinematic space creature design
- Glossy materials with glowing elements
- Breathing animation
- Interactive "Talk to Bot" button
- Deep space nebula environment

### 4. **Smart Authentication**
- Email/password sign up
- Forgot password recovery
- Per-user chat history
- Progress persistence

---

## 📊 Stats

- **17 Chapters** across 6 modules
- **40,000+ words** of educational content
- **50+ code examples**
- **15+ mini projects**
- **Auto-tracking** with dual triggers (time & scroll)

---

## 🎨 Screenshots

### Homepage Hero Section
![Hero](docs/static/img/hero.png)

### Module Cards
![Modules](docs/static/img/modules.png)

### 3D Robot Avatar
![Avatar](docs/static/img/avatar.png)

---

## 🤝 Contributing

This is a hackathon project, but suggestions are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details

---

## 👨‍💻 Author

**Qasim Husnain**
- GitHub: [@QasimHusnain](https://github.com/QasimHusnain)
- LinkedIn: [Qasim Husnain](https://linkedin.com/in/qasimhusnain)

---

## 🙏 Acknowledgments

- **Panaversity** - For organizing the Physical AI Hackathon
- **Google Gemini** - For the powerful LLM API
- **Qdrant** - For the vector database
- **Docusaurus** - For the excellent documentation framework

---

## 📞 Support

Found a bug? Have a question?
- Open an [Issue](https://github.com/QasimHusnain/hakathon-I/issues)
- Email: qasimhusnain@example.com

---

<div align="center">

**⭐ Star this repo if you find it helpful!**

Made with ❤️ for the Physical AI community

[Demo](https://your-demo.vercel.app) • [Report Bug](https://github.com/QasimHusnain/hakathon-I/issues) • [Request Feature](https://github.com/QasimHusnain/hakathon-I/issues)

</div>
