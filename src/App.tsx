import { useMemo, useState } from "react";
import Header from "./components/Header";
import SalaryForm from "./components/SalaryForm";
import SavedHistory from "./components/SavedHistory";
import { HIKEPAY_HISTORY_STORAGE_KEY } from "./constants/salary";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { SalaryInput, SavedCalculation } from "./types/salary";
import { calculateSalary } from "./utils/salaryCalculator";

const defaultSalaryInput: SalaryInput = {
  currentBase: 0,
  currentVariable: 0,
  currentEquity: 0,

  calculationMode: "NEW_BASE",

  newBase: 0,
  hikePercentage: 0,

  newVariable: 0,
  newEquity: 0,
};

export default function App() {
  const [form, setForm] = useState<SalaryInput>(defaultSalaryInput);

  const [history, setHistory] = useLocalStorage<SavedCalculation[]>(
    HIKEPAY_HISTORY_STORAGE_KEY,
    [],
  );

  const result = useMemo(() => {
    return calculateSalary(form);
  }, [form]);

  const handleSave = () => {
    if (form.currentBase <= 0 || result.newBase <= 0) {
      return;
    }

    const nextCalculation: SavedCalculation = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      input: form,
      result,
    };

    setHistory((prev) => [nextCalculation, ...prev].slice(0, 20));
  };

  const handleLoad = (input: SalaryInput) => {
    setForm(input);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClear = () => {
    setHistory([]);
  };

  const handleReset = () => {
    setForm(defaultSalaryInput);
  };

  return (
    <main className="app-shell">
      <Header />

      <SalaryForm
        form={form}
        result={result}
        onChange={setForm}
        onSave={handleSave}
        onReset={handleReset}
      />

      <SavedHistory
        history={history}
        onLoad={handleLoad}
        onDelete={handleDelete}
        onClear={handleClear}
      />
    </main>
  );
}
