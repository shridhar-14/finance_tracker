import { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import IncomeForm from "../components/IncomeForm";
import ExpenseForm from "../components/ExpenseForm";
import BudgetProgress from "../components/BudgetProgress";
import TransactionTable from "../components/TransactionTable";
import Charts from "../components/Charts";

export default function Dashboard() {
  const [summary,setSummary]=useState({});

  const loadSummary=async()=>{
    const {data}=await API.get("/summary");
    setSummary(data);
  };

  useEffect(()=>{ loadSummary(); },[]);

  return(
    <>
      <Navbar/>
      <div className="container mt-4">
        <SummaryCards summary={summary}/>
        <div className="row mt-4">
          <div className="col-md-6"><IncomeForm reload={loadSummary}/></div>
          <div className="col-md-6"><ExpenseForm reload={loadSummary}/></div>
        </div>
        <BudgetProgress/>
        <Charts summary={summary}/>
        <TransactionTable/>
      </div>
    </>
  );
}