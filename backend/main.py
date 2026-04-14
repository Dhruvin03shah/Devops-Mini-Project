import shutil
import tempfile
from pathlib import Path
from typing import Any, Dict

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from services.entity_extractor import EntityAnalyzer
from services.ocr import extract_text_from_image
from services.pdf_extractor import extract_text_from_pdf
from services.summarizer import summarize_text


app = FastAPI(
    title="Healthcare Report Analyzer",
    description="Upload medical reports and receive structured insights.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

entity_analyzer = EntityAnalyzer()


@app.get("/api/health")
def health() -> Dict[str, str]:
    return {"status": "healthy"}


def _detect_file_type(file_path: Path) -> str:
    suffix = file_path.suffix.lower()
    if suffix == ".pdf":
        return "pdf"
    if suffix in {".png", ".jpg", ".jpeg"}:
        return "image"
    raise ValueError("Unsupported file type. Please upload a PDF or image file.")


@app.post("/api/upload")
async def upload_report(file: UploadFile = File(...)) -> JSONResponse:
    if file.content_type not in {
        "application/pdf",
        "image/png",
        "image/jpeg",
        "image/jpg",
    }:
        raise HTTPException(status_code=415, detail="Unsupported file type.")

    temp_path: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=Path(file.filename).suffix) as temp_file:
            shutil.copyfileobj(file.file, temp_file)
            temp_path = Path(temp_file.name)

        file_type = _detect_file_type(temp_path)

        if file_type == "pdf":
            extracted_text = extract_text_from_pdf(temp_path)
        else:
            extracted_text = extract_text_from_image(temp_path)

        if not extracted_text.strip():
            raise ValueError("No text extracted from the provided file.")

        entities = entity_analyzer.analyze(extracted_text)
        summary = summarize_text(extracted_text)

        response: Dict[str, Any] = {
            "summary": summary,
            "symptoms": entities["symptoms"],
            "tests": entities["tests"],
            "medicines": entities["medicines"],
            "values": entities["values"],
            "severity": entities["severity"],
            "extracted_text": extracted_text,
        }

        return JSONResponse(content=response)

    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:  # pragma: no cover - fallback path
        raise HTTPException(status_code=500, detail="Failed to process the report.") from exc
    finally:
        if temp_path:
            try:
                temp_path.unlink(missing_ok=True)  # type: ignore[attr-defined]
            except Exception:
                pass

