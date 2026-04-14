import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import Lottie from "react-lottie";

import animationData from "../animations/upload.json";

type UploadCardProps = {
  onFileSelected: (file: File) => void;
  isLoading: boolean;
};

const acceptedFormats = {
  "application/pdf": [".pdf"],
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
};

export function UploadCard({ onFileSelected, isLoading }: UploadCardProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileSelected(acceptedFiles[0]);
      }
    },
    [onFileSelected]
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    multiple: false,
    accept: acceptedFormats,
  });

  return (
    <motion.div
      className="gradient-border rounded-3xl p-[1px]"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div
        {...getRootProps()}
        className={`rounded-3xl bg-white px-10 py-14 text-center transition-all duration-300 cursor-pointer ${
          isDragActive ? "shadow-card scale-[1.01]" : "shadow-lg shadow-primary/20"
        }`}
      >
        <input {...getInputProps()} />
        <div className="mx-auto mb-8 h-48 w-48">
          <Lottie
            options={{
              loop: true,
              autoplay: true,
              animationData,
              rendererSettings: { preserveAspectRatio: "xMidYMid slice" },
            }}
            height={200}
            width={200}
            isClickToPauseDisabled
          />
        </div>
        <h2 className="text-3xl font-semibold text-accent">Upload Medical Report</h2>
        <p className="mt-3 text-slate-500">
          Drag & drop PDF or image files, or click the button below.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={open}
            className="rounded-full bg-primary px-10 py-3 text-white font-semibold shadow-card hover:-translate-y-0.5 transition"
            disabled={isLoading}
          >
            {isLoading ? "Analyzing..." : "Choose File"}
          </button>
          <p className="text-xs uppercase tracking-widest text-slate-400">
            Supported: PDF, PNG, JPG, JPEG
          </p>
          {isLoading && (
            <motion.div
              className="h-1.5 w-40 overflow-hidden rounded-full bg-secondary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                className="h-full bg-primary"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

