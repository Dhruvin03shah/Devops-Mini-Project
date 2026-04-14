import json
import re
from os import getenv
from pathlib import Path
from typing import Any, Dict, List, Sequence, Tuple


DATA_DIR = Path(__file__).resolve().parents[2] / "data"

VALUE_PATTERN = re.compile(
    r"(?P<name>[A-Za-z][A-Za-z\s/%]*?)\s*[:=-]\s*(?P<value>\d+(?:\.\d+)?)\s*(?P<unit>[A-Za-z/%\d^]+)?"
)
MEDICINE_PATTERN = re.compile(r"([A-Za-z][A-Za-z\s]+?)(?:\s+(\d+(?:\.\d+)?(?:mg|mcg|g|ml|IU|k)?))?\b")


def _load_json(path: Path) -> Any:
    with path.open("r", encoding="utf-8") as file:
        return json.load(file)


class EntityAnalyzer:
    def __init__(self, data_dir: Path | None = None) -> None:
        base_path = Path(getenv("DATA_DIR", str(DATA_DIR)))
        base_dir = data_dir or base_path
        self.symptom_keywords: Sequence[str] = _load_json(base_dir / "symptoms.json")
        self.symptom_lookup = {keyword.lower(): keyword for keyword in self.symptom_keywords}
        self.test_keywords: Dict[str, Sequence[str]] = _load_json(base_dir / "tests.json")
        self.test_lookup = {
            keyword.lower(): keyword for values in self.test_keywords.values() for keyword in values
        }
        self.medicine_keywords: Sequence[str] = _load_json(base_dir / "medicines.json")
        self.medicine_lookup = {keyword.lower(): keyword for keyword in self.medicine_keywords}
        self.normal_ranges: Dict[str, Dict[str, float | str]] = _load_json(base_dir / "normal_ranges.json")

    def analyze(self, text: str) -> Dict[str, Any]:
        lowered_text = text.lower()
        symptoms = self._match_keywords(lowered_text, self.symptom_keywords)
        tests = self._match_test_keywords(lowered_text)
        medicines = self._extract_medicines(text)
        values = self._extract_values(text)
        severity = self._calculate_severity(len(symptoms), values)

        return {
            "symptoms": symptoms,
            "tests": tests,
            "medicines": medicines,
            "values": values,
            "severity": severity,
        }

    @staticmethod
    def _match_keywords(text: str, keywords: Sequence[str]) -> List[str]:
        found: list[str] = []
        seen: set[str] = set()
        for keyword in keywords:
            key_lower = keyword.lower()
            if key_lower in text and key_lower not in seen:
                found.append(keyword)
                seen.add(key_lower)
        return found

    def _match_test_keywords(self, text: str) -> List[str]:
        found: list[str] = []
        seen: set[str] = set()
        for keyword in self.test_lookup.values():
            key_lower = keyword.lower()
            if key_lower in text and key_lower not in seen:
                found.append(keyword)
                seen.add(key_lower)
        return found

    def _extract_medicines(self, text: str) -> List[str]:
        found: list[str] = []
        for match in MEDICINE_PATTERN.finditer(text):
            name = match.group(1).strip()
            if len(name) < 3:
                continue
            if name.lower() in self.medicine_lookup:
                value = match.group(0).strip()
                if value not in found:
                    found.append(value)
        return found

    def _extract_values(self, text: str) -> List[Dict[str, Any]]:
        values: list[Dict[str, Any]] = []
        for match in VALUE_PATTERN.finditer(text):
            name = match.group("name").strip()
            value = float(match.group("value"))
            unit = (match.group("unit") or "").strip()
            status = self._compare_with_range(name, value)

            values.append(
                {
                    "name": name,
                    "value": value,
                    "unit": unit,
                    "status": status,
                }
            )
        return values

    def _compare_with_range(self, name: str, value: float) -> str:
        normalized = name.lower().replace(" ", "")
        for key, range_info in self.normal_ranges.items():
            if key.replace(" ", "") == normalized:
                min_value = float(range_info.get("min", 0))
                max_value = float(range_info.get("max", 0))
                if value < min_value:
                    return "LOW"
                if value > max_value:
                    return "HIGH"
                return "NORMAL"
        return "UNKNOWN"

    @staticmethod
    def _calculate_severity(symptom_count: int, values: Sequence[Dict[str, Any]]) -> str:
        abnormal_values = sum(1 for v in values if v["status"] in {"HIGH", "LOW"})
        score = (abnormal_values * 2) + symptom_count
        if score <= 2:
            return "mild"
        if score <= 5:
            return "moderate"
        return "critical"

