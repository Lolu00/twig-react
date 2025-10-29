import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import './Auth.css'

function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({ username: '', password: '' })
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()
  const location = useLocation()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.username.trim()) newErrors.username = 'Username is required'
    if (!formData.password.trim()) newErrors.password = 'Password is required'
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted', formData)

    if (!validateForm()) {
      console.log('Validation failed', errors)
      return
    }

    console.log('Validation passed')

    // Simulate auth - accept any username/password for demo
    if (formData.username && formData.password) {
      console.log('Setting session in localStorage')
      localStorage.setItem('ticketapp_session', JSON.stringify({ username: formData.username, loggedIn: true }))
      toast.success(isLogin ? 'Login successful!' : 'Signup successful!')
      const from = location.state?.from?.pathname || '/dashboard'
      console.log('Navigating to', from)
      navigate(from, { replace: true })
    } else {
      console.log('Invalid credentials')
      toast.error('Invalid credentials')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>{isLogin ? 'Login' : 'Sign Up'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className={errors.username ? 'error' : ''}
              required
              aria-describedby={errors.username ? "username-error" : undefined}
              aria-invalid={errors.username ? "true" : "false"}
            />
            {errors.username && <span id="username-error" className="error-message" role="alert" aria-live="polite">{errors.username}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'error' : ''}
              required
              aria-describedby={errors.password ? "password-error" : undefined}
              aria-invalid={errors.password ? "true" : "false"}
            />
            {errors.password && <span id="password-error" className="error-message" role="alert" aria-live="polite">{errors.password}</span>}
          </div>
          <button type="submit" className="btn-submit">{isLogin ? 'Login' : 'Sign Up'}</button>
        </form>
        <p>
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <button type="button" onClick={() => setIsLogin(!isLogin)} className="link-btn">
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </p>
        <footer className="footer">
          <p>&copy; 2025 Ticket Management App. All rights reserved.</p>
        </footer>
      </div>
    </div>
  )
}

export default Auth
