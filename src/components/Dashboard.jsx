import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import './Dashboard.css'

function Dashboard() {
  const [stats, setStats] = useState({ total: 0, open: 0, resolved: 0 })
  const navigate = useNavigate()

  useEffect(() => {
    const session = localStorage.getItem('ticketapp_session')
    if (!session) {
      navigate('/auth/login')
      return
    }

    // Load tickets from localStorage (simulate API)
    const tickets = JSON.parse(localStorage.getItem('tickets') || '[]')
    const total = tickets.length
    const open = tickets.filter(t => t.status === 'open').length
    const resolved = tickets.filter(t => t.status === 'closed').length
    setStats({ total, open, resolved })
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('ticketapp_session')
    toast.info('Logged out successfully')
    navigate('/')
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Tickets</h3>
          <p className="stat-number">{stats.total}</p>
        </div>
        <div className="stat-card">
          <h3>Open Tickets</h3>
          <p className="stat-number">{stats.open}</p>
        </div>
        <div className="stat-card">
          <h3>Resolved Tickets</h3>
          <p className="stat-number">{stats.resolved}</p>
        </div>
      </div>
      <div className="dashboard-actions">
        <Link to="/tickets" className="btn btn-primary">Manage Tickets</Link>
      </div>
      <footer className="footer">
        <p>&copy; 2025 Ticket Management App. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Dashboard
