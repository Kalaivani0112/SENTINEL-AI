# 🛡️ SENTINEL AI
### AI-Powered Cybersecurity Anomaly Detection System

**Detect. Defend. Secure.**

SENTINEL AI is a cybersecurity anomaly detection demo platform designed to identify suspicious network activity, analyze potential threats, and manage security alerts through an interactive dashboard.

The project combines a React-based frontend with a FastAPI backend and SQLite database to demonstrate a modern security monitoring workflow.

---

## 🚀 Features

### 1. Security Dashboard
- Events analyzed overview
- Threat detection statistics
- Active security alerts
- Protected assets monitoring
- Network activity visualization

### 2. Threat Analysis
- Analyze network traffic inputs
- Identify suspicious activity using rule-based detection
- Generate risk scores
- Display threat severity and detection reasons

### 3. Alert Management
- View security alerts
- Search and filter alerts
- Filter by severity and status
- View alert details
- Update alert status
- Add investigation notes
- Store alert information in SQLite

### 4. Network Activity
- Network traffic visualization
- Activity monitoring demo

### 5. Settings
- Dark and light themes
- Dashboard preferences

### 6. Help Center
- Project guidance and information

---

## 🧰 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Styling | CSS |
| Build Tool | Vite |
| Charts | Recharts |
| Icons | Lucide React |
| Backend | Python, FastAPI |
| Database | SQLite |
| API | REST API |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

---

## 🏗️ Project Architecture

```text
SENTINEL-AI/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── routes.py
│   │   ├── schemas.py
│   │   ├── model.py
│   │   ├── data.py
│   │   └── alert_store.py
│   │
│   ├── data/
│   │   └── sentinel_alerts.db
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── index.html
│
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites
- Python 3.10+
- Node.js
- npm

### 1. Clone Repository

```bash
git clone https://github.com/Kalaivani0112/SENTINEL-AI.git
cd SENTINEL-AI
```

### 2. Backend Setup

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment.

Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start backend:

```bash
uvicorn app.main:app --reload
```

Backend API:

```text
http://127.0.0.1:8000
```

API Documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Backend health check |
| GET | `/api/dashboard` | Dashboard information |
| POST | `/api/analyze` | Analyze network flow |
| GET | `/api/alerts` | Retrieve alerts |
| GET | `/api/alerts/{alert_id}` | Retrieve alert details |
| PATCH | `/api/alerts/{alert_id}` | Update alert status or notes |

---

## 🗄️ Database

SENTINEL AI uses SQLite for persistent alert storage.

Database capabilities:
- Store security alerts
- Maintain alert statuses
- Save investigation notes
- Track status history
- Retrieve previously stored alerts

---

## 🌐 Live Demo

**Frontend:**  
https://sentinel-ai-three-roan.vercel.app

**Backend:**  
https://sentinel-ai-backend-y1gt.onrender.com

**API Documentation:**  
https://sentinel-ai-backend-y1gt.onrender.com/docs

---

## 🔐 Important Note

This project is an educational cybersecurity demonstration.

The dashboard uses simulated data, and the anomaly detection engine uses rule-based logic. It does not currently perform live packet capture or provide production-grade intrusion detection.

---

## 🎯 Project Objective

To demonstrate how cybersecurity monitoring platforms can visualize network activity, identify suspicious patterns, calculate risk indicators, and manage security alerts using modern web technologies.

---

## 👩‍💻 Developer

**Kalaivani C**

B.E. Computer Science and Engineering

GitHub: https://github.com/Kalaivani0112

LinkedIn: https://www.linkedin.com/in/kalaivani-c-8b8920288/

---

**SENTINEL AI – Detect. Defend. Secure.**
