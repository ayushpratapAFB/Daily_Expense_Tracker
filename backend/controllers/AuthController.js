const User = require("../models/User")
const jwt = require("jsonwebtoken")

class AuthController {
  // Register user
  static async register(req, res) {
    try {
      const { username, email, password } = req.body

      if (!username || !email || !password) {
        return res.status(400).json({ error: "Missing required fields" })
      }

      const existingUser = await User.findByEmail(email)
      if (existingUser) {
        return res.status(409).json({ error: "Email already exists" })
      }

      const user = await User.create(username, email, password)
      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "24h" })

      res.status(201).json({
        message: "User registered successfully",
        user,
        token,
      })
    } catch (error) {
      console.error("Register error:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  }

  // Login user
  static async login(req, res) {
    try {
      const { email, password } = req.body

      if (!email || !password) {
        return res.status(400).json({ error: "Missing email or password" })
      }

      const user = await User.findByEmail(email)
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" })
      }

      const isPasswordValid = await User.verifyPassword(password, user.password)
      if (!isPasswordValid) {
        return res.status(401).json({ error: "Invalid credentials" })
      }

      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "24h" })

      res.json({
        message: "Login successful",
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          daily_limit: user.daily_limit,
        },
        token,
      })
    } catch (error) {
      console.error("Login error:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  }

  // Get current user
  static async getCurrentUser(req, res) {
    try {
      const user = await User.findById(req.user.id)
      res.json(user)
    } catch (error) {
      console.error("Get user error:", error)
      res.status(500).json({ error: "Internal server error" })
    }
  }
}

module.exports = AuthController
