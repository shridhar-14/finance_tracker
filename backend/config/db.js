const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "kunu2003",
  database: "finance_tracker"
});

module.exports = db.promise();