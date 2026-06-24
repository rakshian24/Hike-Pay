import { IN_HAND_PERCENTAGE } from "../constants/salary";
import type {
  CalculationMode,
  SalaryInput,
  SalaryResult,
} from "../types/salary";
import { formatCurrency, formatPercent } from "../utils/formatters";
import InputField from "./InputField";
import ResultCard from "./ResultCard";

type SalaryFormProps = {
  form: SalaryInput;
  result: SalaryResult;
  onChange: React.Dispatch<React.SetStateAction<SalaryInput>>;
  onSave: () => void;
  onReset: () => void;
};

export default function SalaryForm({
  form,
  result,
  onChange,
  onSave,
  onReset,
}: SalaryFormProps) {
  const updateNumber = (field: keyof SalaryInput, value: number) => {
    onChange((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const updateMode = (mode: CalculationMode) => {
    onChange((prev) => ({
      ...prev,
      calculationMode: mode,
    }));
  };

  const canSave = form.currentBase > 0 && result.newBase > 0;

  return (
    <>
      <section className="card">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Step 1</p>
            <h2>Current / Last Compensation</h2>
          </div>
        </div>

        <div className="form-grid">
          <InputField
            label="Current / Last Base Salary"
            value={form.currentBase}
            onChange={(value) => updateNumber("currentBase", value)}
            placeholder="Example: 4000000"
            prefix="₹"
          />

          <InputField
            label="Current Variable / Bonus"
            value={form.currentVariable}
            onChange={(value) => updateNumber("currentVariable", value)}
            placeholder="Example: 500000"
            prefix="₹"
          />

          <InputField
            label="Current RSU / ESOP Yearly Value"
            value={form.currentEquity}
            onChange={(value) => updateNumber("currentEquity", value)}
            placeholder="Example: 1000000"
            prefix="₹"
          />
        </div>

        <div className="single-result">
          <ResultCard
            label="Current Yearly CTC"
            value={formatCurrency(result.currentCTC)}
          />
        </div>
      </section>

      <section className="card">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Step 2</p>
            <h2>New Offer / Hike Details</h2>
          </div>
        </div>

        <div className="mode-card">
          <label className="radio-option">
            <input
              type="radio"
              checked={form.calculationMode === "NEW_BASE"}
              onChange={() => updateMode("NEW_BASE")}
            />
            <span>I know my new base salary</span>
          </label>

          <label className="radio-option">
            <input
              type="radio"
              checked={form.calculationMode === "HIKE_PERCENTAGE"}
              onChange={() => updateMode("HIKE_PERCENTAGE")}
            />
            <span>I know my hike percentage</span>
          </label>
        </div>

        <div className="form-grid">
          {form.calculationMode === "NEW_BASE" ? (
            <InputField
              label="New Base Salary"
              value={form.newBase}
              onChange={(value) => updateNumber("newBase", value)}
              placeholder="Example: 5200000"
              prefix="₹"
            />
          ) : (
            <InputField
              label="Hike Percentage"
              value={form.hikePercentage}
              onChange={(value) => updateNumber("hikePercentage", value)}
              placeholder="Example: 30"
              suffix="%"
              allowNegative
              allowDecimal
            />
          )}

          <InputField
            label="New Variable / Bonus"
            value={form.newVariable}
            onChange={(value) => updateNumber("newVariable", value)}
            placeholder="Example: 600000"
            prefix="₹"
          />

          <InputField
            label="New RSU / ESOP Yearly Value"
            value={form.newEquity}
            onChange={(value) => updateNumber("newEquity", value)}
            placeholder="Example: 1200000"
            prefix="₹"
          />
        </div>
      </section>

      <section className="card result-section">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Step 3</p>
            <h2>Calculation Result</h2>
          </div>
        </div>

        <div className="results-grid">
          <ResultCard
            label="New Base Salary"
            value={formatCurrency(result.newBase)}
            variant="success"
          />

          <ResultCard
            label="Base Salary Hike"
            value={formatPercent(result.hikePercentage)}
            variant={result.hikePercentage >= 0 ? "success" : "warning"}
          />

          <ResultCard
            label="Estimated Monthly In-hand"
            value={formatCurrency(result.monthlyInHand)}
            variant="success"
          />

          <ResultCard
            label="New Yearly CTC"
            value={formatCurrency(result.newCTC)}
            variant="success"
          />

          <ResultCard
            label="Overall CTC Hike"
            value={formatPercent(result.ctcHikePercentage)}
            variant={result.ctcHikePercentage >= 0 ? "success" : "warning"}
          />
        </div>

        <p className="note">
          Monthly in-hand is calculated as {IN_HAND_PERCENTAGE}% of new base
          salary divided by 12. This is an estimate for negotiation, not an
          exact tax calculation.
        </p>

        <div className="actions">
          <button type="button" onClick={onSave} disabled={!canSave}>
            Save Calculation
          </button>

          <button type="button" className="secondary-button" onClick={onReset}>
            Reset
          </button>
        </div>
      </section>
    </>
  );
}
