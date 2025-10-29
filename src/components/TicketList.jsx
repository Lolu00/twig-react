import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import TicketForm from './TicketForm'
import './TicketList.css'

function TicketList() {
  const [tickets, setTickets] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingTicket, setEditingTicket] = useState(null)

  useEffect(() => {
    loadTickets()
  }, [])

  const loadTickets = () => {
    const storedTickets = JSON.parse(localStorage.getItem('tickets') || '[]')
    setTickets(storedTickets)
  }

  const saveTickets = (newTickets) => {
    localStorage.setItem('tickets', JSON.stringify(newTickets))
    setTickets(newTickets)
  }

  const handleCreate = (ticketData) => {
    const newTicket = {
      id: Date.now(),
      ...ticketData,
      createdAt: new Date().toISOString()
    }
    const newTickets = [...tickets, newTicket]
    saveTickets(newTickets)
    setShowForm(false)
    toast.success('Ticket created successfully!')
  }

  const handleUpdate = (ticketData) => {
    const updatedTickets = tickets.map(ticket =>
      ticket.id === editingTicket.id ? { ...ticket, ...ticketData } : ticket
    )
    saveTickets(updatedTickets)
    setEditingTicket(null)
    setShowForm(false)
    toast.success('Ticket updated successfully!')
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      const filteredTickets = tickets.filter(ticket => ticket.id !== id)
      saveTickets(filteredTickets)
      toast.success('Ticket deleted successfully!')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'green'
      case 'in_progress': return 'amber'
      case 'closed': return 'gray'
      default: return 'gray'
    }
  }

  return (
    <div className="ticket-list">
      <header className="ticket-header">
        <h1>Ticket Management</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">Create Ticket</button>
      </header>

      {showForm && (
        <TicketForm
          onSubmit={editingTicket ? handleUpdate : handleCreate}
          onCancel={() => { setShowForm(false); setEditingTicket(null) }}
          initialData={editingTicket}
        />
      )}

      <div className="tickets-grid">
        {tickets.map(ticket => (
          <div key={ticket.id} className="ticket-card">
            <h3>{ticket.title}</h3>
            <p>{ticket.description}</p>
            <div className="ticket-meta">
              <span className={`status status-${getStatusColor(ticket.status)}`}>{ticket.status.replace('_', ' ')}</span>
              <span>Priority: {ticket.priority || 'N/A'}</span>
            </div>
            <div className="ticket-actions">
              <button onClick={() => { setEditingTicket(ticket); setShowForm(true) }} className="btn btn-secondary">Edit</button>
              <button onClick={() => handleDelete(ticket.id)} className="btn btn-danger">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {tickets.length === 0 && (
        <p className="no-tickets">No tickets found. Create your first ticket!</p>
      )}
      <footer className="footer">
        <p>&copy; 2025 Ticket Management App. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default TicketList
