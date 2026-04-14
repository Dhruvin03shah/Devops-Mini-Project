import axios from "axios";
import type { ReportAnalysis } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export async function uploadReport(file: File): Promise<ReportAnalysis> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await axios.post<ReportAnalysis>(`${API_BASE_URL}/api/upload`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
}

