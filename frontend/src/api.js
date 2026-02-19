const API_BASE = "http://127.0.0.1:8000/api/tickets";

export const fetchTickets = async (filters = {}) => {
  const params = new URLSearchParams(filters).toString();
  const response = await fetch(`${API_BASE}/?${params}`);
  return response.json();
};

export const createTicket = async (data) => {
  const response = await fetch(`${API_BASE}/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const updateTicket = async (id, data) => {
  const response = await fetch(`${API_BASE}/${id}/`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const fetchStats = async () => {
  const response = await fetch(`${API_BASE}/stats/`);
  return response.json();
};

export const classifyTicket = async (description) => {
  const response = await fetch(`${API_BASE}/classify/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description }),
  });
  return response.json();
};
