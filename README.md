# \# 🛡️ SENTINEL AI

# \### Intelligent Cybersecurity Threat Detection Dashboard

# 

# \*\*Detect. Defend. Secure.\*\*

# 

# SENTINEL AI is a cybersecurity anomaly-detection demo platform designed to analyze network-flow features, identify suspicious activity indicators, and visualize potential security risks through an interactive dashboard.

# 

# \## ✨ Features

# 

# \- Interactive cybersecurity dashboard

# \- Dark and light theme support

# \- Network-flow analysis

# \- Rule-based anomaly detection

# \- Risk scoring from 0–100

# \- Threat severity classification

# \- Detection reasons and analysis results

# \- REST API integration

# \- Responsive user interface

# 

# \## 🧰 Tech Stack

# 

# \*\*Frontend\*\*

# \- React.js

# \- Vite

# \- JavaScript

# \- CSS

# \- Recharts

# \- Framer Motion

# \- Lucide React

# 

# \*\*Backend\*\*

# \- Python

# \- FastAPI

# \- Pydantic

# \- Uvicorn

# 

# \## 🧠 Detection Engine

# 

# The current demo uses a Python-based rule engine to evaluate:

# 

# \- Failed login attempts

# \- Connection rate

# \- Number of destination hosts

# \- Data-transfer volume

# \- Packet volume

# \- Connection duration

# \- Network protocol

# 

# The engine generates a risk score, severity level, and explanations based on configured rules.

# 

# \## 📂 Project Structure

# 

# ```text

# SENTINEL-AI/

# ├── backend/

# │   └── app/

# │       ├── main.py

# │       └── model.py

# ├── frontend/

# │   ├── src/

# │   │   ├── components/

# │   │   ├── App.jsx

# │   │   ├── main.jsx

# │   │   └── styles.css

# │   └── package.json

# ├── .gitignore

# └── README.md

# ```

# 

# \## ⚙️ Installation and Setup

# 

# \### 1. Clone the repository

# 

# ```bash

# git clone YOUR\_GITHUB\_REPOSITORY\_URL

# cd SENTINEL-AI

# ```

# 

# \### 2. Start the backend

# 

# ```bash

# cd backend

# python -m venv .venv

# ```

# 

# Install dependencies:

# 

# ```bash

# .venv\\Scripts\\python.exe -m pip install -r requirements.txt

# ```

# 

# Start the API:

# 

# ```bash

# .venv\\Scripts\\python.exe -m uvicorn app.main:app --reload --port 8000

# ```

# 

# Backend documentation:

# 

# http://127.0.0.1:8000/docs

# 

# \### 3. Start the frontend

# 

# Open another terminal:

# 

# ```bash

# cd frontend

# npm install

# npm run dev

# ```

# 

# Open:

# 

# http://localhost:5173

# 

# \## 🔌 API Endpoints

# 

# | Method | Endpoint | Description |

# |---|---|---|

# | GET | `/api/health` | Backend health check |

# | GET | `/api/dashboard` | Dashboard information |

# | POST | `/api/analyze` | Analyze network-flow data |

# 

# \## 🧪 Example Detection Result

# 

# \- Status: Anomaly

# \- Severity: Critical

# \- Risk Score: 100/100

# 

# The score is a rule-based demo indicator, not a probability or proof of an attack.

# 

# \## 🔐 Disclaimer

# 

# SENTINEL AI is an educational cybersecurity demonstration project. It currently uses synthetic/demo data and rule-based detection. It does not perform real-time packet capture or establish that an actual cyberattack has occurred.

# 

# Use only authorized network data and environments.

# 

# \## 👩‍💻 Developer

# 

# \*\*Kalaivani C\*\*  

# B.E. Computer Science and Engineering  

# Aspiring AI Engineer | Full-Stack Developer

# 

# \---

# 

# ⭐ If you find this project interesting, consider starring the repository!

