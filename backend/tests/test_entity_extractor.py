from pathlib import Path

from services.entity_extractor import EntityAnalyzer


DATA_DIR = Path(__file__).resolve().parents[2] / "data"


def test_entity_analysis_detects_symptoms_and_values():
    analyzer = EntityAnalyzer(data_dir=DATA_DIR)

    sample_text = """
    Patient reports fever and headache for three days.
    CBC indicates Hb: 10.2 g/dL and WBC: 12000 cells/uL.
    Prescribed Paracetamol 500mg twice daily.
    """

    result = analyzer.analyze(sample_text)

    assert "fever" in result["symptoms"]
    assert any(value["name"].lower().startswith("hb") and value["status"] == "LOW" for value in result["values"])
    assert result["severity"] in {"mild", "moderate", "critical"}

