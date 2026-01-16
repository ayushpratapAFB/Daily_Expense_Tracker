import { useState } from "react"

const CATEGORIES = ["Food", "Transport", "Entertainment", "Shopping", "Utilities", "Other"]

function EditExpenseDialog({ expense, onEdit, onCancel }) {
  const [description, setDescription] = useState(expense.description)
  const [amount, setAmount] = useState(expense.amount.toString())
  const [category, setCategory] = useState(expense.category)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!description.trim() || !amount) return

    const numAmount = Number.parseFloat(amount)
    if (numAmount <= 0) return

    setIsSubmitting(true)
    try {
      await onEdit(expense.id, description, numAmount, category)
      onCancel()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: 'white', padding: '20px', borderRadius: '4px', width: '400px', maxWidth: '90%' }}>
        <h3 style={{ marginBottom: '15px', fontSize: '18px' }}>Edit Expense</h3>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Amount (Rs)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" disabled={isSubmitting} style={{ flex: 1, padding: '10px', background: '#2196f3', color: 'white', border: 'none', borderRadius: '4px' }}>
              {isSubmitting ? "Updating..." : "Update"}
            </button>
            <button type="button" onClick={onCancel} style={{ flex: 1, padding: '10px', background: '#ccc', border: 'none', borderRadius: '4px' }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export function ExpenseList({ expenses, onDeleteExpense, onEditExpense, isLoading, selectedDate }) {
  const [editingExpense, setEditingExpense] = useState(null)

  if (isLoading) {
    return (
      <div style={{ background: 'white', padding: '20px', border: '1px solid #ddd', borderRadius: '4px', textAlign: 'center' }}>
        Loading...
      </div>
    )
  }

  if (expenses.length === 0) {
    return (
      <div style={{ background: 'white', padding: '20px', border: '1px solid #ddd', borderRadius: '4px', textAlign: 'center' }}>
        No expenses found.
      </div>
    )
  }

  return (
    <div style={{ background: 'white', padding: '20px', border: '1px solid #ddd', borderRadius: '4px' }}>
      <h2 style={{ marginBottom: '15px', fontSize: '20px' }}>Expenses ({expenses.length})</h2>
      
      <div>
        {expenses.map((expense) => (
          <div
            key={expense.id}
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '12px', 
              borderBottom: '1px solid #eee'
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: '4px' }}>
                <span style={{ 
                  display: 'inline-block',
                  padding: '2px 8px', 
                  background: '#e3f2fd', 
                  fontSize: '12px', 
                  borderRadius: '3px',
                  marginRight: '8px'
                }}>
                  {expense.category}
                </span>
                <span>{expense.description}</span>
              </div>
              <div style={{ fontSize: '12px', color: '#666' }}>
                {expense.created_at 
                  ? new Date(expense.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                  : new Date(expense.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                }
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ fontWeight: 'bold', fontSize: '18px' }}>Rs {Math.round(Number(expense.amount))}</span>
              <button onClick={() => setEditingExpense(expense)} style={{ padding: '4px 8px', border: '1px solid #ccc', background: 'white', borderRadius: '3px', fontSize: '14px' }}>
                Edit
              </button>
              <button onClick={() => onDeleteExpense(expense.id)} style={{ padding: '4px 8px', border: '1px solid #f44336', background: 'white', color: '#f44336', borderRadius: '3px', fontSize: '14px' }}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {editingExpense && (
        <EditExpenseDialog 
          expense={editingExpense} 
          onEdit={onEditExpense} 
          onCancel={() => setEditingExpense(null)} 
        />
      )}
    </div>
  )
}