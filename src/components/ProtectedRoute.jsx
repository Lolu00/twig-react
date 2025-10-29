import { Navigate, useLocation } from 'react-router-dom'

function ProtectedRoute({ children }) {
  const location = useLocation()
  const session = localStorage.getItem('ticketapp_session')

  if (!session) {
    // Redirect to login, but save the attempted location
    return <Navigate to="/auth/login" state={{ from: location }} replace />
  }

  return children
}

export default ProtectedRoute
