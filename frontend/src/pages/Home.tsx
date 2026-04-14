import { motion } from "framer-motion";
import { UploadCard } from "../components/UploadCard";

type HomePageProps = {
  onFileSelected: (file: File) => void;
  isLoading: boolean;
  error: string | null;
};

export function HomePage({ onFileSelected, isLoading, error }: HomePageProps) {
  return (
    <>
      <motion.header initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-primary font-semibold tracking-[0.2em] uppercase">Healthcare AI</p>
        <h1 className="mt-2 text-5xl font-bold text-accent">
          Report Analyzer <span className="text-primary">2.0</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Upload prescriptions, lab reports or scans to instantly extract medical insights,
          summarize findings, and understand severity on a simple visual dashboard.
        </p>
      </motion.header>

      <div className="mt-10 max-w-5xl">
        <UploadCard onFileSelected={onFileSelected} isLoading={isLoading} />
      </div>

      {error && (
        <motion.div
          className="mt-8 rounded-2xl border border-red-100 bg-red-50/80 px-6 py-4 text-red-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {error}
        </motion.div>
      )}
    </>
  );
}

