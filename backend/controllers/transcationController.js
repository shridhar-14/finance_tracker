const db = require("../config/db");

exports.getTransactions = async (req, res) => {
  const [rows] = await db.query(`
    SELECT 'income' AS type, source AS name, amount, date
    FROM income WHERE user_id=?
    UNION ALL
    SELECT 'expense' AS type, category AS name, amount, date
    FROM expenses WHERE user_id=?
    ORDER BY date DESC
  `, [req.user.id, req.user.id]);

  res.json(rows);
};