# AKfinity E-Commerce (Monorepo)

Frontend: React + Vite + TypeScript + Tailwind
Backend: FastAPI (Uvicorn) + PostgreSQL (via Docker Compose)

## Prerequisites
- Node.js 18+
- Docker & Docker Compose
- Python 3.12 (optional for local backend without Docker)

## Quick Start (Docker Compose)
```bash
docker compose up -d
```
- Frontend: http://localhost:5173
- Backend: http://localhost:8000

## Frontend (local)
```bash
cd frontend
npm install
npm run dev
```

## Backend (local)
```bash
cd backend
python -m venv .venv
. .venv/Scripts/activate  # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload
```

## Routes (placeholder)
- GET /health
- /auth: login, signup, logout (placeholders)
- /products: list, details (placeholders)
- /cart: get, add/remove (placeholders)
- /orders: create/list (placeholders)

## Env
Copy `backend/.env.example` to `backend/.env` and update secrets.

## Next Steps
- Implement JWT auth and persistence
- Add PostgreSQL models and migrations (SQLAlchemy + Alembic)
- Build search and filtering APIs
- Flesh out frontend routes and pages

