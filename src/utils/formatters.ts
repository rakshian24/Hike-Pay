export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
};

export const formatPercent = (value: number): string => {
  const sign = value > 0 ? "+" : "";

  return `${sign}${(Number(value) || 0).toFixed(2)}%`;
};

export const formatDateTime = (date: string): string => {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
};
