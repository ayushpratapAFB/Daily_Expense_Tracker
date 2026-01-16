const Expense = require("../models/Expense")
const User = require("../models/User")

class ExpenseController {
  // Create expense
  static async create(req, res) {
    try {
      const { amount, category, description, expense_date } = req.body
      const userId = req.user.id

      if (!amount || !category) {
        return res.status(400).json({ error: "Missing required fields" })
      }

      if (isNaN(amount) || amount <= 0) {
        return res.status(400).json({ error: "Amount must be a positive number" })
      }

      const expense = await Expense.create(userId, amount, category, description || "", expense_date)
      res.status(201).json({ message: "Expense added successfully", expense })
    } catch (error) {
      console.error("Create expense error:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  }

  // Get today's expenses
  static async getTodayExpenses(req, res) {
    try {
      const userId = req.user.id
      const today = new Date().toISOString().split("T")[0]
      const expenses = await Expense.getByDateRange(userId, today)
      const user = await User.findById(userId)
      const totalSpent = await Expense.getTodayTotal(userId)

      res.json({
        expenses,
        dailyLimit: user.daily_limit,
        totalSpent,
        remaining: user.daily_limit - totalSpent,
      })
    } catch (error) {
      console.error("Get expenses error:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  }

  // Get expenses for date range
  static async getExpensesByDateRange(req, res) {
    try {
      const { startDate, endDate } = req.query
      const userId = req.user.id

      if (!startDate) {
        return res.status(400).json({ error: "startDate is required" })
      }

      const expenses = await Expense.getByDateRange(userId, startDate, endDate)
      res.json(expenses)
    } catch (error) {
      console.error("Get expenses error:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  }

  // Update expense
  static async update(req, res) {
    try {
      const { id } = req.params
      const { amount, category, description } = req.body
      const userId = req.user.id

      const expense = await Expense.findById(id)
      if (!expense || expense.user_id !== userId) {
        return res.status(404).json({ error: "Expense not found" })
      }

      const updatedExpense = await Expense.update(id, amount, category, description)
      res.json({ message: "Expense updated successfully", expense: updatedExpense })
    } catch (error) {
      console.error("Update expense error:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  }

  // Delete expense
  static async delete(req, res) {
    try {
      const { id } = req.params
      const userId = req.user.id

      const expense = await Expense.findById(id)
      if (!expense || expense.user_id !== userId) {
        return res.status(404).json({ error: "Expense not found" })
      }

      await Expense.delete(id)
      res.json({ message: "Expense deleted successfully" })
    } catch (error) {
      console.error("Delete expense error:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  }
}

module.exports = ExpenseController
