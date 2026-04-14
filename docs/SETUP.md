# Local Setup Instructions

## 1. Clone and prerequisites

- Install Python 3.11, Node.js 20, npm, Tesseract OCR (optional for local dev, installed automatically in Docker).
- Ensure Git, Docker Desktop, and (optionally) gcloud CLI are available.

```bash
git clone <repo_url> healthcare-report-analyzer
cd healthcare-report-analyzer
```

## 2. Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8080
```

Environment variables (optional):

| Variable | Purpose | Default |
|----------|---------|---------|
| `DATA_DIR` | Override path to dictionaries | `../data` |
| `LOG_LEVEL` | Adjust FastAPI logging | `info` |

## 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env  # (create if needed)
echo "VITE_API_URL=http://localhost:8080" >> .env
npm run dev
```

Open `http://localhost:5173` and upload a sample PDF/image.

## 4. Docker (optional)

```bash
# Backend
docker build -t healthcare-backend -f backend/Dockerfile .
docker run -p 8080:8080 healthcare-backend

# Frontend
docker build -t healthcare-frontend -f frontend/Dockerfile .
docker run -p 8081:80 healthcare-frontend
```

## 5. Testing

```bash
cd backend
pytest
```

CI automatically executes the same command plus frontend builds before deployment.

