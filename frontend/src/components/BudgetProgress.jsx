import { useState } from "react";
import API from "../api";

export default function BudgetProgress() {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [month, setMonth] = useState("");
  const [status, setStatus] = useState(null);

  // Set Budget
  const handleSetBudget = async () => {
    if (!category || !amount || !month) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/budget", {
        category,
        amount,
        month
      });

      alert("Budget Set Successfully");
      loadBudgetStatus();
    } catch (err) {
      console.error(err);
      alert("Error setting budget");
    }
  };

  // Load Budget Status
  const loadBudgetStatus = async () => {
    if (!category || !month) {
      alert("Select category and month");
      return;
    }

    try {
      const { data } = await API.get(
        `/budget?category=${category}&month=${month}`
      );

      setStatus(data);
    } catch (err) {
      console.error(err);
      alert("Error loading budget");
    }
  };

  const percent = status?.percent || 0;
  const used = status?.used || 0;
  const budgetAmount = status?.budgetAmount || 0;

  return (
    <div className="card p-3 shadow mt-4">
      <h5 className="mb-3">Monthly Budget Tracker</h5>

      <div className="row">
        <div className="col-md-4">
          <input
            className="form-control mb-2"
            placeholder="Category (Food, Travel...)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <input
            type="number"
            className="form-control mb-2"
            placeholder="Budget Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <input
            type="month"
            className="form-control mb-2"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
        </div>

        <div className="col-md-2 d-grid">
          <button
            className="btn btn-primary"
            onClick={handleSetBudget}
          >
            Set
          </button>
        </div>
      </div>

      <button
        className="btn btn-outline-secondary mt-2"
        onClick={loadBudgetStatus}
      >
        Check Budget Status
      </button>

      {status && (
        <div className="mt-3">
          <p>
            Used: ₹{used} / ₹{budgetAmount}
          </p>

          <div className="progress">
            <div
              className={`progress-bar ${
                percent > 100
                  ? "bg-danger"
                  : percent > 70
                  ? "bg-warning"
                  : "bg-success"
              }`}
              role="progressbar"
              style={{ width: `${percent}%` }}
            >
              {percent.toFixed(1)}%
            </div>
          </div>

          {percent > 100 && (
            <p className="text-danger mt-2">
              ⚠ Budget Exceeded!
            </p>
          )}
        </div>
      )}
    </div>
  );
}