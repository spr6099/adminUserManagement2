import React, { useState } from 'react'
import "./login.css"
import { useAuth } from '../../../hooks/useContext'
import { useNavigate } from 'react-router-dom'


const Login = () => {

  const { login } = useAuth()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({ email: "", password: "" })


  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }


  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setError("")
      setLoading(false)
      const loggedInUser = await login(formData)
      setLoading(false)
      if (loggedInUser.role === "admin") {
        navigate("/admin")
      } else {
        navigate("/user")
      }
    } catch (error) {
      // console.log(error)
      setError(error?.data.message || "error")
    } finally {
      setLoading(false)
    }
  }

  return (

    <div className="login">
      <div className="login-card">
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <p> if you are new .. pls register <button onClick={() => navigate("/register")} className="reg-button">Register</button></p>
          <button
            disabled={loading}
            className="log-button">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login

