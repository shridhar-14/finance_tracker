const db = require("../config/db");

exports.addIncome = async (req, res) => {
  const { source, amount, frequency, date } = req.body;

  await db.query(
    "INSERT INTO income (user_id,source,amount,frequency,date) VALUES (?,?,?,?,?)",
    [req.user.id, source, amount, frequency, date]
  );

  res.json({ message: "Income Added" });
};

exports.getIncome = async (req, res) => {
  const [rows] = await db.query(
    "SELECT * FROM income WHERE user_id=? ORDER BY date DESC",
    [req.user.id]
  );

  res.json(rows);
};