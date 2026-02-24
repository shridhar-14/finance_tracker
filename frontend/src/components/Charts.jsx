import { Bar, Pie } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement);

export default function Charts({summary}){
  const barData={
    labels:["Income","Expense"],
    datasets:[{
      label:"Finance",
      data:[summary.totalIncome||0, summary.totalExpense||0],
      backgroundColor:["green","red"]
    }]
  };

  const pieData={
    labels:["Income","Expense"],
    datasets:[{
      data:[summary.totalIncome||0, summary.totalExpense||0],
      backgroundColor:["green","red"]
    }]
  };

  return(
    <div className="row mt-4">
      <div className="col-md-6"><Bar data={barData}/></div>
      <div className="col-md-6"><Pie data={pieData}/></div>
    </div>
  );
}