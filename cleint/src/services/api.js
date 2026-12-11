import apiClient from '../lib/apiClient';

const TOKEN_KEY = 'ticket_system_token';
const USER_KEY = 'ticket_system_user';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
} 

export function saveAuth(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export async function login({ email, password }) {
  try {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Login failed', { cause: error });
  }
}

export async function loginUser(email, password) {
  return login({ email, password });
}

export async function logout() {
  const response = await apiClient.post('/auth/logout');
  return response.data;
}

export async function logoutUser() {
  return logout();
}

export async function fetchTickets(status = 'All') {
  const query = status && status !== 'All' ? `?status=${encodeURIComponent(status)}` : '';
  const response = await apiClient.get(`/tickets${query}`);
  return response.data;
}

export async function fetchTicketById(id) {
  if (!id) return null;
  const response = await apiClient.get(`/tickets/${id}`);
  return response.data;
}

export async function createTicket(payload) {
  const response = await apiClient.post('/tickets', payload);
  return response.data;
}

export async function updateTicketStatus(id, status) {
  const response = await apiClient.put(`/tickets/${id}`, { status });
  return response.data;
}

export async function deleteTicket(id) {
  const response = await apiClient.delete(`/tickets/${id}`);
  return response.data;
}
