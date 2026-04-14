# Deployment Guide

## Prerequisites

- Google Cloud project with billing enabled.
- Enabled APIs: Artifact Registry, Cloud Run, Cloud Build, IAM, Service Usage.
- gcloud CLI installed locally (optional but helpful).

## 1. Artifact Registry

1. Create a repository (Docker format) named `healthcare`:
   ```bash
   gcloud artifacts repositories create healthcare \
     --repository-format=docker \
     --location=REGION
   ```
2. Grant your Cloud Run deployer service account `roles/artifactregistry.writer`.

## 2. Service Account

1. Create a deployer account:
   ```bash
   gcloud iam service-accounts create healthcare-deployer
   ```
2. Grant roles:
   ```bash
   gcloud projects add-iam-policy-binding $PROJECT_ID \
     --member="serviceAccount:healthcare-deployer@$PROJECT_ID.iam.gserviceaccount.com" \
     --role="roles/run.admin"

   gcloud projects add-iam-policy-binding $PROJECT_ID \
     --member="serviceAccount:healthcare-deployer@$PROJECT_ID.iam.gserviceaccount.com" \
     --role="roles/iam.serviceAccountUser"

   gcloud projects add-iam-policy-binding $PROJECT_ID \
     --member="serviceAccount:healthcare-deployer@$PROJECT_ID.iam.gserviceaccount.com" \
     --role="roles/artifactregistry.writer"
   ```
3. Generate a JSON key and add it to GitHub Secrets as `GCP_SA_KEY`.

## 3. Cloud Run

The GitHub Actions workflow runs:

```bash
docker build -f backend/Dockerfile -t REGION-docker.pkg.dev/PROJECT_ID/healthcare/healthcare-backend:SHA .
docker push REGION-docker.pkg.dev/PROJECT_ID/healthcare/healthcare-backend:SHA
gcloud run deploy healthcare-report-analyzer \
  --image REGION-docker.pkg.dev/PROJECT_ID/healthcare/healthcare-backend:SHA \
  --region REGION \
  --allow-unauthenticated \
  --cpu 1 \
  --memory 2Gi \
  --timeout 300
```

Cloud Run exposes port `8080`. Ensure `VITE_API_URL` on the frontend (during build or runtime) points to the Cloud Run HTTPS URL.

## 4. GitHub Secrets

| Secret          | Description                             |
|-----------------|-----------------------------------------|
| `GCP_PROJECT_ID`| Google Cloud project ID                 |
| `REGION`        | Region for Artifact Registry + Cloud Run|
| `GCP_SA_KEY`    | JSON key for deployment service account |

Optional additional secret: `SERVICE_NAME` if you change it from the default `healthcare-report-analyzer`.

## 5. Frontend Hosting

- Option A: build and host the `frontend` dist folder via Cloud Storage + Cloud CDN, Netlify, or Vercel.
- Option B: containerize the frontend (Dockerfile provided) and deploy separately to Cloud Run / Cloud Run Jobs / Cloudflare Pages.

Point the frontend’s environment variable `VITE_API_URL` to the backend Cloud Run URL (e.g., `https://healthcare-report-analyzer-abc123-uc.a.run.app`).

