const TicketDetails = ({ ticket, loading, onClose, onStatusChange, onDelete, busy }) => {
  if (loading) {
    return (
      <div className="panel">
        <p>Loading ticket details...</p>
      </div>
    );
  }

  if (!ticket) {
    return null;
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Ticket Details</h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
          Close
        </button>
      </div>

      <div className="details-grid">
        <div className="detail-item">
          <strong>Ticket ID</strong>
          <span className="mono">{ticket._id}</span>
        </div>
        <div className="detail-item">
          <strong>Customer Name</strong>
          <span>{ticket.customerName}</span>
        </div>
        <div className="detail-item">
          <strong>Customer Email</strong>
          <span>{ticket.customerEmail}</span>
        </div>
        <div className="detail-item">
          <strong>Priority</strong>
          <span>{ticket.priority}</span>
        </div>
        <div className="detail-item">
          <strong>Status</strong>
          <span>{ticket.status}</span>
        </div>
        <div className="detail-item">
          <strong>Created At</strong>
          <span>{new Date(ticket.createdAt).toLocaleString()}</span>
        </div>
        <div className="detail-item">
          <strong>Updated At</strong>
          <span>{new Date(ticket.updatedAt).toLocaleString()}</span>
        </div>
      </div>

      <div className="detail-item" style={{ marginBottom: '10px' }}>
        <strong>Subject</strong>
        <span>{ticket.subject}</span>
      </div>

      <div className="detail-item">
        <strong>Description</strong>
        <div className="detail-description">{ticket.description}</div>
      </div>

      <div className="actions-cell">
        <label htmlFor="detail-status">Update Status:</label>
        <select
          id="detail-status"
          className="inline-select"
          value={ticket.status}
          disabled={busy}
          onChange={(e) => onStatusChange(ticket._id, e.target.value)}
        >
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        <button
          type="button"
          className="btn btn-danger btn-sm"
          disabled={busy}
          onClick={() => onDelete(ticket._id)}
        >
          Delete Ticket
        </button>
      </div>
    </div>
  );
}

export default TicketDetails;
