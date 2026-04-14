import { motion } from "framer-motion";
import type { ReportAnalysis } from "../types";
import { SeverityBadge } from "./SeverityBadge";

type ResultSectionProps = {
  data: ReportAnalysis;
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.1 },
  }),
};

export function ResultSection({ data }: ResultSectionProps) {
  return (
    <section className="mt-14">
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <h3 className="text-3xl font-semibold text-accent">Report Insights</h3>
        <SeverityBadge level={data.severity} />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <SectionCard title="Summary" content={data.summary || "Summary not available."} index={0} />
        <SectionCard
          title="Symptoms"
          content={data.symptoms.length ? data.symptoms.join(", ") : "No symptoms detected"}
          index={1}
        />
        <SectionCard
          title="Tests"
          content={data.tests.length ? data.tests.join(", ") : "No tests mentioned"}
          index={2}
        />
        <SectionCard
          title="Medicines"
          content={data.medicines.length ? data.medicines.join(", ") : "No medicines found"}
          index={3}
        />
        <ValueCard values={data.values} index={4} />
        <SectionCard title="Extracted Text" content={data.extracted_text} index={5} />
      </div>
    </section>
  );
}

type SectionCardProps = {
  title: string;
  content: string;
  index: number;
};

function SectionCard({ title, content, index }: SectionCardProps) {
  return (
    <motion.article
      className="rounded-2xl bg-white p-6 shadow-lg shadow-primary/10"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      custom={index}
      exit="hidden"
    >
      <h4 className="text-lg font-semibold text-accent">{title}</h4>
      <p className="mt-3 text-slate-600 whitespace-pre-wrap leading-relaxed">{content}</p>
    </motion.article>
  );
}

type ValueCardProps = {
  values: ReportAnalysis["values"];
  index: number;
};

function ValueCard({ values, index }: ValueCardProps) {
  return (
    <motion.article
      className="rounded-2xl bg-white p-6 shadow-lg shadow-primary/10"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      custom={index}
      exit="hidden"
    >
      <h4 className="text-lg font-semibold text-accent">Abnormal Values</h4>
      <div className="mt-4 space-y-3">
        {values.length ? (
          values.map((valueEntry) => (
            <div
              key={`${valueEntry.name}-${valueEntry.value}`}
              className="flex items-center justify-between rounded-xl border border-secondary px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-accent">{valueEntry.name}</p>
                <p className="text-xs text-slate-500">
                  {valueEntry.value} {valueEntry.unit}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  valueEntry.status === "HIGH"
                    ? "bg-red-100 text-red-600"
                    : valueEntry.status === "LOW"
                    ? "bg-orange-100 text-orange-600"
                    : valueEntry.status === "NORMAL"
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {valueEntry.status}
              </span>
            </div>
          ))
        ) : (
          <p className="text-slate-500">No abnormal values detected.</p>
        )}
      </div>
    </motion.article>
  );
}

