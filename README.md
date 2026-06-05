# Event Registration Portal - Quantum Dev Summit 2026

A premium full-stack web application for club event registrations.

## 🚀 Features
- **Modern UI**: Glassmorphic design with futuristic gradients.
- **Responsive**: Fully functional on mobile, tablet, and desktop.
- **Registration**: Form with real-time validation and persistent storage.
- **Admin View**: Access all registrations at `/admin`.

## 🛠️ Tech Stack
- **Frontend**: React, Vite, Vanilla CSS, Lucide Icons, Axios.
- **Backend**: Node.js, Express, SQLite, Zod (validation).

## 📦 Installation & Setup

### 1. Prerequisites
- Node.js (v16+)
- npm

### 2. Backend Setup
```bash
cd backend
npm install
node server.js
```
The server will start on `http://localhost:5000`.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The application will be available at `http://localhost:5173`.

## 🛡️ API Endpoints
- `POST /api/register`: Register a new participant.
- `GET /api/registrations`: Fetch all registrations (used in Admin view).

## 📄 Deliverables
- [x] Frontend Implementation
- [x] Backend Implementation
- [x] Database Integration (SQLite)
- [x] Input Validation (Zod)
- [x] Success/Confirmation Page
- [x] Admin/View All Endpoint
