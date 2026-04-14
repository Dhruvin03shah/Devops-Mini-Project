# API Reference

Base URL depends on environment:

- Local: `http://localhost:8080`
- Cloud Run: `https://<service>-<hash>-<region>.a.run.app`

## `GET /api/health`

Health probe.

**Response**

```json
{ "status": "healthy" }
```

## `POST /api/upload`

Multipart form-data upload.

| Field | Type       | Notes                                    |
|-------|------------|------------------------------------------|
| file  | UploadFile | Accepts PDF, PNG, JPG, or JPEG documents |

**Response**

```json
{
  "summary": "Important findings...",
  "symptoms": ["fever", "fatigue"],
  "tests": ["CBC", "TSH"],
  "medicines": ["Paracetamol 500mg"],
  "values": [
    {
      "name": "Hb",
      "value": 10.2,
      "unit": "g/dL",
      "status": "LOW"
    }
  ],
  "severity": "moderate",
  "extracted_text": "..."
}
```

**Status codes**

- `200`: Successful extraction.
- `400`: Invalid/empty file.
- `415`: Unsupported MIME type.
- `500`: Unexpected server error.

### Error example

```json
{
  "detail": "Unsupported file type."
}
```

