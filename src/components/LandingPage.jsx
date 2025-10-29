import { Link } from 'react-router-dom'
import './LandingPage.css'

function LandingPage() {
  return (
    <div className="landing-page">
      <header className="hero">
        <div className="hero-content">
          <h1>Ticket Management App</h1>
          <p>Efficiently manage your tickets with our robust platform.</p>
          <div className="cta-buttons">
            <Link to="/auth/login" className="btn btn-primary">Login</Link>
            <Link to="/auth/signup" className="btn btn-secondary">Get Started</Link>
          </div>
        </div>
        <div className="decorative-circle"></div>
        <img src="/shared-assets/wave.svg" alt="Wavy background" className="wave-bg" />
      </header>
      <section className="features">
        <div className="feature-card">
          <h3>Create Tickets</h3>
          <p>Easily create and track new tickets.</p>
        </div>
        <div className="feature-card">
          <h3>Manage Status</h3>
          <p>Update ticket status from open to resolved.</p>
        </div>
        <div className="feature-card">
          <h3>Dashboard Insights</h3>
          <p>Get overview of all your tickets.</p>
        </div>
        <div className="decorative-circle"></div>
        <div className="decorative-circle second"></div>
      </section>
      <footer className="footer">
        <p>&copy; 2025 Ticket Management App. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default LandingPage
