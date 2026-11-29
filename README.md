\# BhashaSathi 🌾

\### AI-Powered Multilingual Farming Assistant



BhashaSathi is a farmer-friendly web application designed to make agricultural information easier to access through simple, multilingual interaction.



It aims to help farmers explore information about crop diseases, farming practices, weather awareness, market prices, and government schemes in their preferred language.



\## 🌟 Key Features



\- \*\*Multilingual Support:\*\* Telugu, Hindi, Tamil, Kannada, and English.

\- \*\*Language-Aware Responses:\*\* Detects supported writing scripts and responds in the corresponding language.

\- \*\*Voice Input:\*\* Allows users to enter questions using browser speech recognition where supported.

\- \*\*Farming Assistance:\*\* Provides sample guidance on crop diseases, farming techniques, weather, and market-related topics.

\- \*\*Simple User Interface:\*\* Designed for accessible and straightforward interaction.

\- \*\*Docker Support:\*\* Run the frontend and backend using Docker Compose.



\## 🛠️ Technology Stack



\*\*Frontend\*\*

\- React

\- Vite

\- JavaScript

\- CSS



\*\*Backend\*\*

\- Python

\- FastAPI

\- Pydantic



\*\*Development and Deployment\*\*

\- Docker

\- Docker Compose



\## 📁 Project Structure



```text

BhashaSathi/

├── backend/

│   ├── main.py

│   ├── requirements.txt

│   └── Dockerfile

├── frontend/

│   ├── src/

│   │   ├── App.jsx

│   │   ├── App.css

│   │   ├── index.css

│   │   └── main.jsx

│   ├── Dockerfile

│   └── package.json

├── data/

├── .env.example

├── .gitignore

├── docker-compose.yml

└── README.md

```



\## 🚀 Getting Started



\### Prerequisites



\- Docker Desktop

\- Git



\### 1. Clone the Repository



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

cd BhashaSathi

```



\### 2. Configure Environment Variables



Create a `.env` file in the project root using `.env.example` as a reference.



Add an API key only if using the optional API-powered mode.



\*\*Never upload your actual `.env` file or API keys to GitHub.\*\*



\### 3. Run with Docker Compose



```bash

docker compose up -d --build

```



\### 4. Open the Application



\- Frontend: http://localhost:5173

\- Backend API: http://localhost:8000

\- API Documentation: http://localhost:8000/docs



\## 🔌 Backend API Endpoints



| Endpoint | Purpose |

|---|---|

| `/health` | Check backend health |

| `/api/languages` | View supported languages |

| `/api/features` | View application features |

| `/api/chat` | Submit farming questions |



\## 🧪 Current Prototype Status



The current prototype includes a working web interface and a demonstration backend with predefined responses.



\*\*Important:\*\* In demo mode, responses are generated using predefined topic-based logic. Live weather feeds, real-time market prices, verified government scheme databases, telephone calling, and full production AI integration are not yet implemented.



Voice input depends on browser support and microphone permissions.



\## 🔮 Future Enhancements



\- Integrate reliable live weather and agricultural market data.

\- Connect verified government scheme information.

\- Expand regional language support.

\- Add production-grade AI-powered agricultural assistance.

\- Introduce telephone-based voice interaction for basic-phone users.

\- Improve accessibility for rural communities.



\## 🎯 Project Vision



Our vision is to reduce language and technology barriers in agriculture by making useful farming information easier to understand and access.



\*\*BhashaSathi — Farming Information in Your Language.\*\*



\---



Developed as an innovation project for the Avishkaar Season 4 National Innovation Hackathon.

