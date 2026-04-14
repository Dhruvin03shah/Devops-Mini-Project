import type { ReportAnalysis } from "../types";
import { ResultSection } from "../components/ResultSection";

type ResultPageProps = {
  data: ReportAnalysis | null;
};

export function ResultPage({ data }: ResultPageProps) {
  if (!data) return null;
  return <ResultSection data={data} />;
}

