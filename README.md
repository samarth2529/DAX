# DAX - AI Assistant 🧠

DAX is an advanced, modular AI assistant designed to provide a comprehensive, real-time interactive experience. Powered by a neural core, DAX features natural language understanding, computer vision capabilities, real-time hardware monitoring, and interactive voice (Live Agent) capabilities.

## 🚀 Features

- **🧠 AI Brain**: Natural language processing for intelligent intent parsing and context-aware responses.
- **👁️ Vision Engine**: Real-time on-screen text reading (OCR) and webcam analysis utilizing computer vision (OpenCV, ONNX Runtime).
- **🗣️ Live Agent Mode**: Real-time voice interaction with integrated dictation service.
- **💻 Hardware Monitoring**: Live tracking of system metrics (CPU, Memory, etc.) pushed to the UI via WebSockets.
- **⚡ System & Web Controllers**: Execute macros, manage web integrations, and trigger system-level tasks.
- **🌐 Neural Dashboard**: A stunning React frontend with dynamic 3D visualizations, interactive widgets, and fluid animations.

## 🛠️ Technology Stack

### Backend
- **Framework**: FastAPI (Python)
- **Database**: SQLite with SQLAlchemy
- **AI/ML**: ONNX Runtime, OpenCV, MediaPipe, InsightFace
- **Communication**: WebSockets for real-time frontend synchronization

### Frontend
- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS v4, PostCSS
- **Animations & 3D**: Framer Motion, GSAP, React Three Fiber (Three.js), React tsParticles
- **State Management**: Zustand
- **Icons**: Lucide React

## 📂 Project Structure

```
DAX/
├── backend/          # FastAPI server, AI logic, and system controllers
├── config/           # Application configuration files
├── database/         # SQLite DB and SQLAlchemy managers
├── frontend/         # React application (Vite setup)
├── models/           # Downloaded AI models (ONNX, faces, voice binaries)
├── utils/            # Helper scripts and utilities
├── vision_main.py    # Separate FastAPI service for vision capabilities (runs on port 8001)
├── download_models.py# Script to download necessary AI models
└── requirements.txt  # Python dependencies
```

## ⚙️ Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+

### 1. Setup Backend
```bash
# Clone the repository and navigate to the project directory
cd DAX

# Install Python dependencies
pip install -r requirements.txt

# Download required AI models
python download_models.py
# (Or use `python download_tiny.py` for smaller models)
```

### 2. Setup Frontend
```bash
cd frontend

# Install Node.js dependencies
npm install
```

### 3. Running the Application

You will need to run the services concurrently.

**Start the main Backend Server:**
```bash
python backend/main.py
```
*(Runs on `http://127.0.0.1:8000`)*

**Start the Vision Server:**
```bash
python vision_main.py
```
*(Runs on `http://127.0.0.1:8001`)*

**Start the Frontend Development Server:**
```bash
cd frontend
npm run dev
```

## 🤝 Contributing
Contributions are welcome! Feel free to open issues or submit pull requests for enhancements, bug fixes, or new integrations.

## 📜 License
*Please specify the license here.*
