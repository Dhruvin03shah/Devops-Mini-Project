export type AbnormalValue = {
  name: string;
  value: number | string;
  unit: string;
  status: "HIGH" | "LOW" | "NORMAL" | "UNKNOWN";
};

export type ReportAnalysis = {
  summary: string;
  symptoms: string[];
  tests: string[];
  medicines: string[];
  values: AbnormalValue[];
  severity: "mild" | "moderate" | "critical";
  extracted_text: string;
};

