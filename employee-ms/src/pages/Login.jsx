import { useState } from "react"
import "./Login.css"

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simple validation (you can replace with backend auth later)
    if (email && password) {
      onLogin()
    } else {
      alert("Please enter valid email & password")
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="title">Employee Management System</h2>
        <form onSubmit={handleSubmit}>
          <h3>Login</h3>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#">Forgot password?</a>
          </div>
          <button type="submit" className="login-btn">Login</button>
        </form>
      </div>
    </div>
  )
}
