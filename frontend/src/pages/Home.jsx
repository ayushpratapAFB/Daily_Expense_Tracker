import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import useSWR from "swr"
import { ExpenseDashboard } from "../components/ExpenseDashboard"
import { AddExpenseForm } from "../components/AddExpenseForm"
import { ExpenseList } from "../components/ExpenseList"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")
    
    if (!token || !userData) {
      navigate("/login", { replace: true })
      return
    }
    
    setIsAuthenticated(true)
    setUser(JSON.parse(userData))
  }, [navigate])

  const { data: expenseData, mutate, isLoading } = useSWR(
    isAuthenticated ? `http://localhost:5000/api/expenses?startDate=${selectedDate}&endDate=${selectedDate}` : null,
    async (url) => {
      const token = localStorage.getItem("token")
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.status === 401) {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        navigate("/login")
        return []
      }
      if (!res.ok) throw new Error("Failed to fetch expenses")
      const data = await res.json()
      return data
    },
    { revalidateOnFocus: false, revalidateOnReconnect: false }
  )

  if (!isAuthenticated) {
    return null
  }

  const expenses = Array.isArray(expenseData) ? expenseData : []
  const DAILY_LIMIT = Number(user?.daily_limit) || 5000
  const totalSpent = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0)
  const remaining = DAILY_LIMIT - totalSpent
  const percentageUsed = (totalSpent / DAILY_LIMIT) * 100

  const handleAddExpense = async (description, amount, category) => {
    try {
      const token = localStorage.getItem("token")
      const requestBody = { 
        description: description || "", 
        amount: Number(amount), 
        category: category || "Other", 
        expense_date: selectedDate 
      }
      
      console.log("Sending expense data:", requestBody)
      
      const res = await fetch("http://localhost:5000/api/expenses", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json", 
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify(requestBody)
      })
      
      const responseData = await res.json()
      console.log("Response:", responseData)
      
      if (!res.ok) {
        console.error("Failed to add expense:", responseData)
        alert(responseData.error || "Failed to add expense")
        return
      }
      
      mutate()
    } catch (err) {
      console.error("Failed to add expense:", err)
      alert("Failed to add expense. Please try again.")
    }
  }

  const handleDeleteExpense = async (id) => {
    try {
      const token = localStorage.getItem("token")
      const res = await fetch(`http://localhost:5000/api/expenses/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.ok) mutate()
    } catch (err) {
      console.error("Failed to delete expense:", err)
    }
  }

  const handleEditExpense = async (id, description, amount, category) => {
    try {
      const token = localStorage.getItem("token")
      const res = await fetch(`http://localhost:5000/api/expenses/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ description, amount, category })
      })
      if (res.ok) mutate()
    } catch (err) {
      console.error("Failed to update expense:", err)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login")
  }

  const isToday = selectedDate === new Date().toISOString().split("T")[0]

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '28px', marginBottom: '5px' }}>Expense Tracker</h1>
          <p>Welcome, {user?.username}</p>
        </div>
        <button onClick={handleLogout} style={{ padding: '8px 16px', border: '1px solid #ccc', background: 'white', borderRadius: '4px' }}>
          Logout
        </button>
      </div>

      <div style={{ background: 'white', padding: '15px', marginBottom: '20px', border: '1px solid #ddd', borderRadius: '4px' }}>
        <label style={{ display: 'block', marginBottom: '8px' }}>Select Date:</label>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input 
            type="date" 
            value={selectedDate} 
            onChange={(e) => setSelectedDate(e.target.value)} 
            max={new Date().toISOString().split("T")[0]}
            style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          {!isToday && (
            <button onClick={() => setSelectedDate(new Date().toISOString().split("T")[0])} style={{ padding: '8px 16px', border: '1px solid #ccc', background: 'white', borderRadius: '4px' }}>
              Today
            </button>
          )}
        </div>
      </div>

      <ExpenseDashboard 
        totalSpent={totalSpent} 
        dailyLimit={DAILY_LIMIT} 
        remaining={remaining} 
        percentageUsed={percentageUsed} 
      />
      
      {isToday && <AddExpenseForm onAddExpense={handleAddExpense} />}
      
      <ExpenseList 
        expenses={expenses} 
        onDeleteExpense={handleDeleteExpense} 
        onEditExpense={handleEditExpense} 
        isLoading={isLoading} 
        selectedDate={selectedDate} 
      />
    </div>
  )
}
