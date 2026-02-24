const db = require("../config/db");

exports.getSummary = async (req, res) => {
  const userId = req.user.id;

  const [income] = await db.query(
    "SELECT SUM(amount) totalIncome FROM income WHERE user_id=?",
    [userId]
  );

  const [expense] = await db.query(
    "SELECT SUM(amount) totalExpense FROM expenses WHERE user_id=?",
    [userId]
  );

  const totalIncome = income[0].totalIncome || 0;
  const totalExpense = expense[0].totalExpense || 0;

  const savings = totalIncome - totalExpense;

  res.json({ totalIncome, totalExpense, savings });
};