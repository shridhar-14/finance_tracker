const db = require("../config/db");

exports.setBudget = async (req, res) => {
  const { category, amount, month } = req.body;

  await db.query(
    "INSERT INTO budgets (user_id,category,amount,month) VALUES (?,?,?,?)",
    [req.user.id, category, amount, month]
  );

  res.json({ message: "Budget Set" });
};

exports.getBudgetStatus = async (req, res) => {
  const { category, month } = req.query;

  const [budget] = await db.query(
    "SELECT amount FROM budgets WHERE user_id=? AND category=? AND month=?",
    [req.user.id, category, month]
  );

  if (!budget.length)
    return res.json({ message: "No budget set" });

  const [expense] = await db.query(
    "SELECT SUM(amount) total FROM expenses WHERE user_id=? AND category=?",
    [req.user.id, category]
  );

  const used = expense[0].total || 0;
  const budgetAmount = budget[0].amount;
  const percent = (used / budgetAmount) * 100;

  res.json({ budgetAmount, used, percent });
};