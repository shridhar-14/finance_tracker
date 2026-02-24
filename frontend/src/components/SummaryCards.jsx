export default function SummaryCards({summary}){
  return(
    <div className="row text-center">
      <div className="col-md-4">
        <div className="card bg-success text-white p-3 shadow">
          <h5>Total Income</h5>
          <h3>{summary.totalIncome}</h3>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card bg-danger text-white p-3 shadow">
          <h5>Total Expense</h5>
          <h3>{summary.totalExpense}</h3>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card bg-primary text-white p-3 shadow">
          <h5>Savings</h5>
          <h3>{summary.savings}</h3>
        </div>
      </div>
    </div>
  );
}