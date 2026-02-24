const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { getSummary } = require("../controllers/summaryController");

router.get("/", auth, getSummary);

module.exports = router;