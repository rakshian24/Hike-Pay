type ResultCardProps = {
  label: string;
  value: string;
  variant?: "default" | "success" | "warning";
};

export default function ResultCard({
  label,
  value,
  variant = "default",
}: ResultCardProps) {
  return (
    <div className={`result-card result-card-${variant}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
