# Mac Setup Guide
## CareerAI — AI-Powered Career Guidance Platform

This document explains how to set up the CareerAI platform on a Mac system.

### 📋 Prerequisites
* **Node.js** (v18+) & **npm**
* **Python** (v3.11+)
* **MongoDB** (Local on port 27017, or a free MongoDB Atlas URI)
* **API Keys Needed**:
  * Google OAuth Client ID & Secret
  * Google Gemini API Key
  * Adzuna App ID & API Key
  * A random JWT secret string

---

### ⚙️ Backend Setup (FastAPI)

1. **Open Terminal** and navigate to the backend directory:
   ```bash
   cd career-guidance/backend
   ```
2. **Create and activate a virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate
   ```
3. **Install python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```
4. **Download the NLP Model** (Required for the Resumer Scorer ML feature):
   ```bash
   python -m spacy download en_core_web_sm
   ```
5. **Set up Environment Variables**:
   Create a `.env` file in the `backend` folder and add your keys:
   ```env
   GEMINI_API_KEY=your_gemini_api_key
   GOOGLE_CLIENT_ID=your_google_oauth_client_id
   GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
   JWT_SECRET=your_jwt_secret
   MONGODB_URL=mongodb://localhost:27017
   ADZUNA_APP_ID=your_adzuna_app_id
   ADZUNA_API_KEY=your_adzuna_api_key
   ADMIN_PASSWORD=your_custom_admin_password
   FRONTEND_URL=http://localhost:5173
   ```
6. **Start the server**:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   *Leave this terminal open and running.*

---

### ⚛️ Frontend Setup (React/Vite)

1. **Open a new Terminal** tab and navigate to the frontend:
   ```bash
   cd career-guidance/frontend
   ```
2. **Install node dependencies**:
   ```bash
   npm install
   ```
3. **Set up Environment Variables**:
   Create a `.env` file in the `frontend` folder:
   ```env
   VITE_API_URL=http://localhost:8000
   ```
4. **Update Google Client ID (CRITICAL)**:
   Open the file `src/pages/Login.jsx`. On line 7, locate the `CLIENT_ID` variable and change it to match your own `GOOGLE_CLIENT_ID`:
   ```javascript
   const CLIENT_ID = 'your_google_oauth_client_id.apps.googleusercontent.com';
   ```
5. **Start the frontend server**:
   ```bash
   npm run dev
   ```

You can now visit your app at `http://localhost:5173`!
