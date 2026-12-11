import SummaryCards from '../components/SummaryCards';
import TicketForm from '../components/TicketForm';
import TicketTable from '../components/TicketTable';
import TicketDetails from '../components/TicketDetails';
import useDashboard from '../hooks/useDashboard';
import useAuth from '../hooks/useAuth';

const DashboardPage = () => {
  const {
    user,
    allTickets,
    filteredTickets,
    statusFilter,
    loading,
    error,
    success,
    showCreateForm,
    setShowCreateForm,
    submitting,
    selectedTicket,
    setSelectedTicket,
    detailsLoading,
    busyId,
    changeFilter,
    handleCreate,
    viewTicket,
    changeStatus,
    removeTicket,
  } = useDashboard();
  const { logout } = useAuth();

  return (
    <div>
      <header className="app-header">
        <h1>Support Ticket Dashboard</h1>
        <div className="header-actions">
          {user?.email && <span className="user-email">{user.email}</span>}
          <button type="button" className="btn btn-secondary btn-sm" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <main className="container">
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <SummaryCards tickets={allTickets} />

        <div className="toolbar">
          <div className="filter-group">
            <label htmlFor="status-filter">Filter by Status:</label>
            <select
              id="status-filter"
              className="inline-select"
              value={statusFilter}
              onChange={(event) => changeFilter(event.target.value)}
            >
              <option value="All">All</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setShowCreateForm((prev) => !prev);
            }}
          >
            {showCreateForm ? 'Hide Form' : 'Create Ticket'}
          </button>
        </div>

        {showCreateForm && (
          <TicketForm
            onSubmit={handleCreate}
            onCancel={() => setShowCreateForm(false)}
            submitting={submitting}
          />
        )}

        {(detailsLoading || selectedTicket) && (
          <TicketDetails
            ticket={selectedTicket}
            loading={detailsLoading}
            onClose={() => setSelectedTicket(null)}
            onStatusChange={changeStatus}
            onDelete={removeTicket}
            busy={selectedTicket ? busyId === selectedTicket._id : false}
          />
        )}

        <TicketTable
          tickets={filteredTickets}
          loading={loading}
          onView={viewTicket}
          onStatusChange={changeStatus}
          onDelete={removeTicket}
          busyId={busyId}
        />
      </main>
    </div>
  );
}

export default DashboardPage;
