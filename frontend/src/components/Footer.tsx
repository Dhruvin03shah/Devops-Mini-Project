export function Footer() {
  return (
    <footer className="mt-20 border-t border-secondary pt-6 text-center text-sm text-slate-500">
      <p>Healthcare Report Analyzer · {new Date().getFullYear()}</p>
      <a
        className="mt-2 inline-block text-primary font-semibold hover:underline"
        href="https://github.com/your-org/healthcare-report-analyzer"
        target="_blank"
        rel="noreferrer"
      >
        View on GitHub
      </a>
    </footer>
  );
}

