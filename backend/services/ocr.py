from pathlib import Path

import cv2
import numpy as np
import pytesseract
from PIL import Image


def _preprocess_image(image_path: Path) -> np.ndarray:
    image = cv2.imread(str(image_path))
    if image is None:
        raise ValueError("Unable to read image for OCR.")

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    blurred = cv2.medianBlur(gray, 3)
    _, thresh = cv2.threshold(blurred, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    return thresh


def extract_text_from_image(image_path: Path) -> str:
    """Run Tesseract OCR on image files."""
    processed = _preprocess_image(image_path)
    pil_image = Image.fromarray(processed)
    text = pytesseract.image_to_string(pil_image)
    return text

