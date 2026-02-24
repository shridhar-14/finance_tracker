import { useEffect, useState } from "react";
import API from "../api";

export default function TransactionTable() {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");

  // Load transactions from backend
  const loadTransactions = async () => {
    try {
      const { data } = await API.get("/transactions");
      setTransactions(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load transactions");
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  // Filter transactions by search
  const filteredTransactions = transactions.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card p-3 shadow mt-4">
      <h5 className="mb-3">Transaction History</h5>

      <input
        className="form-control mb-3"
        placeholder="Search by category or source..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-responsive">
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>Type</th>
              <th>Name</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((t, index) => (
                <tr key={index}>
                  <td>
                    <span
                      className={`badge ${
                        t.type === "income"
                          ? "bg-success"
                          : "bg-danger"
                      }`}
                    >
                      {t.type.toUpperCase()}
                    </span>
                  </td>
                  <td>{t.name}</td>
                  <td
                    className={
                      t.type === "income"
                        ? "text-success fw-bold"
                        : "text-danger fw-bold"
                    }
                  >
                    ₹{t.amount}
                  </td>
                  <td>{new Date(t.date).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}