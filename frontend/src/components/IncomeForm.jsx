import { useState } from "react";
import API from "../api";

export default function IncomeForm({ reload }) {
  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");
  const [frequency, setFrequency] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = async () => {
    await API.post("/income", {
      source,
      amount,
      frequency,
      date
    });

    setSource("");
    setAmount("");
    setFrequency("");
    setDate("");

    reload();
  };

  return (
    <div className="card p-3 shadow">
      <h5>Add Income</h5>
      <input className="form-control my-2" placeholder="Source"
        value={source}
        onChange={(e)=>setSource(e.target.value)} />
      <input className="form-control my-2" placeholder="Amount"
        type="number"
        value={amount}
        onChange={(e)=>setAmount(e.target.value)} />
      <input className="form-control my-2" placeholder="Frequency"
        value={frequency}
        onChange={(e)=>setFrequency(e.target.value)} />
      <input className="form-control my-2"
        type="date"
        value={date}
        onChange={(e)=>setDate(e.target.value)} />
      <button className="btn btn-success w-100" onClick={handleSubmit}>
        Add Income
      </button>
    </div>
  );
}