const getStatusBadgeClass = (status) => {
  if (status === 'Open') return 'badge badge-open';
  if (status === 'In Progress') return 'badge badge-progress';
  return 'badge badge-resolved';
}

const getPriorityBadgeClass = (priority) => {
  if (priority === 'High') return 'badge badge-high';
  if (priority === 'Medium') return 'badge badge-medium';
  return 'badge badge-low';
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString();
}

function TicketTable({ tickets, loading, onView, onStatusChange, onDelete, busyId }) {
  if (loading) {
    return (
      <div className="table-wrapper">
        <div className="empty-state">Loading tickets...</div>
      </div>
    );
  }

  if (tickets.length === 0) {
    return (
      <div className="table-wrapper">
        <div className="empty-state">No tickets found.</div>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Customer Name</th>
            <th>Subject</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Created Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => {
            const isBusy = busyId === ticket._id;
            return (
              <tr key={ticket._id}>
                <td className="mono">{ticket._id.slice(-6).toUpperCase()}</td>
                <td>{ticket.customerName}</td>
                <td>{ticket.subject}</td>
                <td>
                  <span className={getPriorityBadgeClass(ticket.priority)}>
                    {ticket.priority}
                  </span>
                </td>
                <td>
                  <span className={getStatusBadgeClass(ticket.status)}>
                    {ticket.status}
                  </span>
                </td>
                <td>{formatDate(ticket.createdAt)}</td>
                <td>
                  <div className="actions-cell">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onView(ticket._id)}
                    >
                      View
                    </button>

                    <select
                      aria-label={`Change status for ${ticket.subject}`}
                      className="inline-select"
                      value={ticket.status}
                      disabled={isBusy}
                      onChange={(e) => onStatusChange(ticket._id, e.target.value)}
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>

                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      disabled={isBusy}
                      onClick={() => onDelete(ticket._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TicketTable;
