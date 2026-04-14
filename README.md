# Healthcare Report Analyzer

AI-inspired platform to extract structured insights from prescriptions, lab reports, and diagnostic scans. Users upload PDFs or images, the backend performs on-device OCR + NLP, and the frontend renders a modern, animated dashboard with summaries, entities, abnormal values, and severity.

## Architecture

```mermaid
flowchart LR
    U[User Browser] -->|Upload PDF/Image| FE[React + Tailwind Frontend]
    FE -->|POST /api/upload| BE[FastAPI Backend]
    BE -->|PyPDF2 / Tesseract| OCR[(Text Extraction)]
    OCR --> NLP[Entity Analyzer]
    NLP --> SUM[Frequency Summarizer]
    SUM --> BE
    BE -->|JSON Response| FE
    BE -->|Docker| CR[Cloud Run]
    GHA[GitHub Actions] -->|Build & Deploy| CR
    GHA -->|Push Image| AR[Artifact Registry]
```

## Features

- Drag-and-drop uploads with Framer Motion + Lottie animations.
- OCR for PDF/image files (PyPDF2 + pytesseract + OpenCV preprocessing).
- Keyword + regex medical entity detection (symptoms, tests, medicines, abnormal values).
- Frequency-based summarizer and severity scoring.
- Responsive React + Tailwind UI with modular cards.
- FastAPI backend with health and upload routes.
- Dockerized frontend/backend, deployed to Cloud Run via GitHub Actions.

## Tech Stack

- **Frontend:** React 18 + TypeScript, Vite, TailwindCSS, Framer Motion, react-dropzone, react-lottie.
- **Backend:** FastAPI, PyPDF2, pytesseract, OpenCV, Pillow, NumPy.
- **Infrastructure:** Docker, GCP Artifact Registry + Cloud Run, GitHub Actions CI/CD.

## Local Setup

### Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate  # or use your preferred env
pip install -r requirements.txt
uvicorn main:app --reload --port 8080
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Set `VITE_API_URL=http://localhost:8080` in a `.env` file if the backend runs elsewhere.

## Tests

```bash
cd backend
pytest
```

Frontend builds (via `npm run build`) ensure TypeScript + Vite pipelines are sound.

## Deployment Overview

1. Provision Artifact Registry & Cloud Run (see `docs/DEPLOYMENT.md`).
2. Store `GCP_PROJECT_ID`, `REGION`, and `GCP_SA_KEY` (JSON) as GitHub secrets.
3. Push to `main`; GitHub Actions runs tests, builds the backend image, pushes to Artifact Registry, and deploys to Cloud Run with 1 vCPU, 2 GB RAM, 300 s timeout, and unauthenticated access.

## API

See `docs/API.md` for payload definitions. Core endpoints:

- `GET /api/health`
- `POST /api/upload` → returns summary, entities, abnormal values, severity, and raw text.

## Folder Structure

```
.
├── backend
│   ├── main.py
│   ├── services/
│   ├── tests/
│   ├── requirements.txt
│   └── Dockerfile
├── frontend
│   ├── src/
│   ├── package.json
│   └── Dockerfile
├── data/
├── .github/workflows/deploy.yaml
├── cloudrun.yaml
└── docs/
```

More operational detail lives in `docs/DEPLOYMENT.md` and `docs/SETUP.md`. Enjoy building! 🎉

