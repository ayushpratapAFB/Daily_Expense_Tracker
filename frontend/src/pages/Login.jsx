import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Login failed")
        setIsLoading(false)
        return
      }

      localStorage.setItem("token", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))
      navigate("/")
    } catch (err) {
      setError("Connection error")
      setIsLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px' }}>
      <div style={{ background: 'white', padding: '30px', border: '1px solid #ddd', borderRadius: '4px' }}>
        <h1 style={{ marginBottom: '10px', fontSize: '24px' }}>Login</h1>
        <p style={{ marginBottom: '20px', color: '#666' }}>Enter your credentials</p>
        
        <form onSubmit={handleSubmit}>
          {error && (
            <div style={{ padding: '10px', marginBottom: '15px', background: '#ffebee', border: '1px solid #ffcdd2', borderRadius: '4px', color: '#d32f2f' }}>
              {error}
            </div>
          )}

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px' }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            style={{ 
              width: '100%', 
              padding: '12px', 
              background: isLoading ? '#ccc' : '#2196f3', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              fontSize: '16px',
              fontWeight: '500'
            }}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>

          <p style={{ marginTop: '15px', textAlign: 'center', fontSize: '14px' }}>
            Don't have an account? <Link to="/register" style={{ color: '#2196f3', textDecoration: 'none' }}>Register</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
