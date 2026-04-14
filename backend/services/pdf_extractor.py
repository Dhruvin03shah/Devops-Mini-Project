from pathlib import Path

from PyPDF2 import PdfReader


def extract_text_from_pdf(file_path: Path) -> str:
    """Extract text from a PDF file using PyPDF2."""
    reader = PdfReader(str(file_path))
    all_text: list[str] = []

    for page in reader.pages:
        text = page.extract_text() or ""
        all_text.append(text)

    return "\n".join(all_text)

