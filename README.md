BhashaSathi 🌾

AI-Powered Multilingual Farming Assistant

BhashaSathi is a farmer-friendly web application designed to make agricultural information easier to access through simple, multilingual interaction.

It aims to help farmers explore information about crop diseases, farming practices, weather awareness, market prices, and government schemes in their preferred language.

🌟 Key Features

- Multilingual Support: Telugu, Hindi, Tamil, Kannada, and English.
- Language-Aware Responses: Detects supported writing scripts and responds in the corresponding language.
- Voice Input: Allows users to enter questions using browser speech recognition where supported.
- Farming Assistance: Provides sample guidance on crop diseases, farming techniques, weather, and market-related topics.
- Simple User Interface: Designed for accessible and straightforward interaction.
- Docker Support: Run the frontend and backend using Docker Compose.

🛠️ Technology Stack

Frontend
- React
- Vite
- JavaScript
- CSS

Backend
- Python
- FastAPI
- Pydantic

Development and Deployment
- Docker
- Docker Compose

📁 Project Structure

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

🚀 Getting Started

Prerequisites
- Docker Desktop
- Git

1. Clone the Repository

git clone https://github.com/nishanth38012-web/BhashaSathi.git
cd BhashaSathi

2. Configure Environment Variables

Create a .env file in the project root using .env.example as a reference.

Add an API key only if using the optional API-powered mode.

Never upload your actual .env file or API keys to GitHub.

3. Run with Docker Compose

docker compose up -d --build

4. Open the Application

Frontend
