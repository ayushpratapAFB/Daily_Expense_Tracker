import { useState } from "react"

const CATEGORIES = ["Food", "Transport", "Entertainment", "Shopping", "Utilities", "Other"]

export function AddExpenseForm({ onAddExpense }) {
  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState(CATEGORIES[0])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!description.trim() || !amount) {
      return
    }

    const numAmount = Number.parseFloat(amount)
    if (numAmount <= 0) {
      return
    }

    setIsSubmitting(true)
    try {
      await onAddExpense(description, numAmount, category)
      setDescription("")
      setAmount("")
      setCategory(CATEGORIES[0])
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div style={{ background: 'white', padding: '20px', marginBottom: '20px', border: '1px solid #ddd', borderRadius: '4px' }}>
      <h2 style={{ marginBottom: '15px', fontSize: '20px' }}>Add Expense</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Description</label>
          <input
            type="text"
            placeholder="Coffee, Lunch, etc."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Amount (Rs)</label>
            <input
              type="number"
              placeholder="0"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting || !description.trim() || !amount}
          style={{ 
            width: '100%', 
            padding: '10px', 
            background: '#2196f3', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            fontSize: '16px'
          }}
        >
          {isSubmitting ? "Adding..." : "Add Expense"}
        </button>
      </form>
    </div>
  )
}
