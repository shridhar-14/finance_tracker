const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/income", require("./routes/incomeRoutes"));
app.use("/api/expense", require("./routes/expenseRoutes"));
app.use("/api/budget", require("./routes/budgetRoutes"));
app.use("/api/summary", require("./routes/summaryRoutes"));
// app.use("/api/transactions", require("./routes/transactionRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));