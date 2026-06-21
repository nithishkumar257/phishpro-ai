# How PhishGuard AI Works

PhishGuard AI is an intelligent platform designed to analyze emails and detect sophisticated phishing attacks, spear-phishing attempts, and malicious payloads. It mimics a professional Security Operations Center (SOC) environment, providing security analysts with actionable threat intelligence.

## 🏗️ Architecture

The platform is divided into two primary components:

### 1. The Frontend (Vite + React + TypeScript)
The frontend provides a sleek, highly responsive user interface built using **React** and styled with **Tailwind CSS**. We use **Framer Motion** for smooth, realistic scanning animations that give the user immediate feedback during analysis.

Key features of the frontend include:
- **Email Analyzer**: A robust input terminal where users can paste raw email headers or body text.
- **ML Analytics**: Visualizations powered by **Recharts**, breaking down the active model's performance (ROC curves, dataset distribution, feature importance).
- **Threat Intelligence**: Global trends and tracking for emerging campaigns like Quishing (QR Phishing).

### 2. The Backend (Python + FastAPI)
The backend is responsible for receiving the email data and processing it through the detection engine. We chose Python and FastAPI for the backend because it natively supports Machine Learning and Natural Language Processing (NLP) workloads.

## 🔍 The Detection Engine

When an email is pasted into the Analyzer and submitted, the following sequence occurs:

1. **Submission**: The frontend sends a `POST` request to the backend API endpoint (`/api/analyze`).
2. **Feature Extraction**: The backend engine parses the email text and extracts heuristic features, such as:
   - *Urgency Indicators*: Keywords like "immediate action required" or "account restricted".
   - *Domain Matching*: Cross-referencing domains in the email against a known list of spoofed domains (e.g., `paypal-secure-update.com`).
   - *Generic Greetings*: Identifying unpersonalized greetings like "Dear Customer".
3. **Classification**: (Currently powered by simulated heuristics) The engine calculates an overall *phishing score*. If the score exceeds the defined threshold, the email is classified as `Phishing`. Otherwise, it is classified as `Safe`.
4. **Threat Indicators**: A list of specific IOCs (Indicators of Compromise) is generated, detailing exactly *why* the email was flagged.
5. **Response**: The backend returns a JSON payload containing the `is_phishing` boolean, the `confidence` score, and the array of `indicators`.

## 🚀 How to Run the Project

To run the full stack application locally, you will need two separate terminal windows.

### Starting the Backend
1. Open a terminal and navigate to the project root.
2. Activate the virtual environment:
   ```bash
   # Windows
   .\backend\venv\Scripts\Activate.ps1
   
   # Mac/Linux
   source backend/venv/bin/activate
   ```
3. Navigate to the backend directory and start the FastAPI server:
   ```bash
   cd backend
   uvicorn main:app --reload
   ```
   *The backend will now be running on `http://localhost:8000`.*

### Starting the Frontend
1. Open a new terminal and navigate to the project root.
2. Ensure you have installed the dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will now be running (typically on `http://localhost:5173`). Vite is configured to automatically proxy any requests starting with `/api` to the backend server.*
