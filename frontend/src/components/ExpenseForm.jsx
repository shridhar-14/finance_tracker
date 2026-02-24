import { useState } from "react";
import API from "../api";

export default function ExpenseForm({ reload }) {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = async () => {
    if (!category || !amount || !date) {
      alert("Please fill required fields");
      return;
    }

    try {
      await API.post("/expense", {
        category,
        amount,
        description,
        date
      });

      // Reset fields
      setCategory("");
      setAmount("");
      setDescription("");
      setDate("");

      // Reload dashboard summary
      reload();

      alert("Expense Added Successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to add expense");
    }
  };

  return (
    <div className="card p-3 shadow">
      <h5 className="mb-3">Add Expense</h5>

      <input
        className="form-control mb-2"
        placeholder="Category (Food, Travel, Rent...)"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <input
        type="number"
        className="form-control mb-2"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Description (Optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="date"
        className="form-control mb-3"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button
        className="btn btn-danger w-100"
        onClick={handleSubmit}
      >
        Add Expense
      </button>
    </div>
  );
}