const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { addIncome, getIncome } = require("../controllers/incomeController");

router.post("/", auth, addIncome);
router.get("/", auth, getIncome);

module.exports = router;