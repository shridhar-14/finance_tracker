const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { setBudget, getBudgetStatus } = require("../controllers/budgetController");

router.post("/", auth, setBudget);
router.get("/", auth, getBudgetStatus);

module.exports = router;