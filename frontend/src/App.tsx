import { useState } from "react";
import type { ReportAnalysis } from "./types";
import { uploadReport } from "./services/api";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/Home";
import { ResultPage } from "./pages/Result";

function App() {
  const [analysis, setAnalysis] = useState<ReportAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelected = async (file: File) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await uploadReport(file);
      setAnalysis(response);
    } catch (err) {
      setError("Failed to analyze report. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="px-6 py-10 md:px-16">
      <HomePage onFileSelected={handleFileSelected} isLoading={isLoading} error={error} />
      <ResultPage data={analysis} />
      <Footer />
    </div>
  );
}

export default App;

