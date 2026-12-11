import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  createTicket,
  deleteTicket,
  fetchTicketById,
  fetchTickets,
  getStoredUser,
  getToken,
  updateTicketStatus,
} from '../services/api';

export default function useDashboard() {
  const navigate = useNavigate();
  const user = getStoredUser();

  const [allTickets, setAllTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [busyId, setBusyId] = useState(null);

  const loadTickets = useCallback(async (filter = 'All') => {
    setLoading(true);
    setError('');

    try {
      const allResponse = await fetchTickets('All');
      setAllTickets(allResponse.tickets || []);

      if (filter === 'All') {
        setFilteredTickets(allResponse.tickets || []);
      } else {
        const filteredResponse = await fetchTickets(filter);
        setFilteredTickets(filteredResponse.tickets || []);
      }
    } catch (err) {
      if (!getToken()) {
        navigate('/login', { replace: true });
        return;
      }
      setError(err.message || 'Failed to load tickets');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    let active = true;

    fetchTickets('All')
      .then((allResponse) => {
        if (!active) return;
        const list = allResponse.tickets || [];
        setAllTickets(list);
        setFilteredTickets(list);
      })
      .catch((err) => {
        if (!active) return;
        if (!getToken()) {
          navigate('/login', { replace: true });
          return;
        }
        setError(err.message || 'Failed to load tickets');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [navigate]);

  function changeFilter(filter) {
    setStatusFilter(filter);
    setSuccess('');
    loadTickets(filter);
  }

  async function handleCreate(payload) {
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const data = await createTicket(payload);
      setSuccess(data.message || 'Ticket created successfully');
      setShowCreateForm(false);
      await loadTickets(statusFilter);
      return true;
    } catch (err) {
      setError(err.message || 'Failed to create ticket');
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  async function viewTicket(id) {
    setDetailsLoading(true);
    setError('');

    try {
      const data = await fetchTicketById(id);
      setSelectedTicket(data.ticket);
    } catch (err) {
      setError(err.message || 'Failed to load ticket details');
    } finally {
      setDetailsLoading(false);
    }
  }

  async function changeStatus(id, status) {
    setBusyId(id);
    setError('');
    setSuccess('');

    try {
      const data = await updateTicketStatus(id, status);
      setSuccess(data.message || 'Ticket status updated');

      if (selectedTicket?._id === id) {
        setSelectedTicket(data.ticket);
      }

      await loadTickets(statusFilter);
    } catch (err) {
      setError(err.message || 'Failed to update ticket status');
    } finally {
      setBusyId(null);
    }
  }

  async function removeTicket(id) {
    setBusyId(id);
    setError('');
    setSuccess('');

    try {
      const data = await deleteTicket(id);
      setSuccess(data.message || 'Ticket deleted successfully');

      if (selectedTicket?._id === id) {
        setSelectedTicket(null);
      }

      await loadTickets(statusFilter);
    } catch (err) {
      setError(err.message || 'Failed to delete ticket');
    } finally {
      setBusyId(null);
    }
  }

  return {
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
  };
}
