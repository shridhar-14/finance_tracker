const db = require("../config/db");

exports.addExpense = async (req, res) => {
  const { category, amount, description, date } = req.body;

  await db.query(
    "INSERT INTO expenses (user_id,category,amount,description,date) VALUES (?,?,?,?,?)",
    [req.user.id, category, amount, description, date]
  );

  res.json({ message: "Expense Added" });
};

exports.getExpenses = async (req, res) => {
  const [rows] = await db.query(
    "SELECT * FROM expenses WHERE user_id=? ORDER BY date DESC",
    [req.user.id]
  );

  res.json(rows);
};