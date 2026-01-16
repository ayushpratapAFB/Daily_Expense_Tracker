const pool = require("../config/database")

class Expense {
  // Create expense
  static async create(userId, amount, category, description, expenseDate = null) {
    const date = expenseDate || new Date().toISOString().split('T')[0]
    const result = await pool.query(
      "INSERT INTO expenses (user_id, amount, category, description, expense_date) VALUES ($1, $2, $3, $4, $5) RETURNING id, user_id, amount, category, description, expense_date, created_at",
      [userId, amount, category, description, date],
    )
    return result.rows[0]
  }

  // Get expenses for a specific date
  static async getByDateRange(userId, startDate, endDate = null) {
    const end = endDate || startDate
    const result = await pool.query(
      "SELECT id, user_id, amount, category, description, expense_date, created_at FROM expenses WHERE user_id = $1 AND expense_date >= $2 AND expense_date <= $3 ORDER BY created_at DESC",
      [userId, startDate, end],
    )
    return result.rows
  }

  // Get today's total spending
  static async getTodayTotal(userId) {
    const result = await pool.query(
      "SELECT COALESCE(SUM(amount), 0) as total FROM expenses WHERE user_id = $1 AND expense_date = CURRENT_DATE",
      [userId],
    )
    return result.rows[0].total
  }

  // Get expense by ID
  static async findById(id) {
    const result = await pool.query(
      "SELECT id, user_id, amount, category, description, expense_date, created_at FROM expenses WHERE id = $1",
      [id],
    )
    return result.rows[0]
  }

  // Update expense
  static async update(id, amount, category, description) {
    const result = await pool.query(
      "UPDATE expenses SET amount = $1, category = $2, description = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING id, user_id, amount, category, description, expense_date, created_at",
      [amount, category, description, id],
    )
    return result.rows[0]
  }

  // Delete expense
  static async delete(id) {
    const result = await pool.query("DELETE FROM expenses WHERE id = $1 RETURNING id", [id])
    return result.rows[0]
  }
}

module.exports = Expense
