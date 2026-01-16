const express = require("express")
const ExpenseController = require("../controllers/ExpenseController")
const { authenticateToken } = require("../middleware/auth")

const router = express.Router()

router.use(authenticateToken)

router.post("/", ExpenseController.create)
router.get("/today", ExpenseController.getTodayExpenses)
router.get("/", ExpenseController.getExpensesByDateRange)
router.put("/:id", ExpenseController.update)
router.delete("/:id", ExpenseController.delete)

module.exports = router
