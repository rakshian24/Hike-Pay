import type { SavedCalculation, SalaryInput } from "../types/salary";
import {
  formatCurrency,
  formatDateTime,
  formatPercent,
} from "../utils/formatters";

type SavedHistoryProps = {
  history: SavedCalculation[];
  onLoad: (input: SalaryInput) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
};

export default function SavedHistory({
  history,
  onLoad,
  onDelete,
  onClear,
}: SavedHistoryProps) {
  if (history.length === 0) {
    return (
      <section className="card">
        <div className="section-heading">
          <div>
            <p className="section-kicker">History</p>
            <h2>Saved Calculations</h2>
          </div>
        </div>

        <p className="empty-state">
          No saved calculations yet. Save an offer calculation to compare it
          later.
        </p>
      </section>
    );
  }

  return (
    <section className="card">
      <div className="section-heading">
        <div>
          <p className="section-kicker">History</p>
          <h2>Saved Calculations</h2>
        </div>

        <button type="button" className="text-button" onClick={onClear}>
          Clear all
        </button>
      </div>

      <div className="history-list">
        {history.map((item) => (
          <article className="history-item" key={item.id}>
            <div>
              <p className="history-date">{formatDateTime(item.createdAt)}</p>

              <h3>{formatCurrency(item.result.newCTC)} CTC</h3>

              <p className="history-summary">
                Base: {formatCurrency(item.result.newBase)} · In-hand:{" "}
                {formatCurrency(item.result.monthlyInHand)} · Hike:{" "}
                {formatPercent(item.result.hikePercentage)}
              </p>
            </div>

            <div className="history-actions">
              <button type="button" onClick={() => onLoad(item.input)}>
                Load
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => onDelete(item.id)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
