import React, { useEffect, useState } from "react";
import { fetchTickets, updateTicket } from "../api";

const TicketList = () => {
  const [tickets, setTickets] = useState([]);
  const [filters, setFilters] = useState({});

  const loadTickets = async () => {
    const data = await fetchTickets(filters);
    setTickets(data);
  };

  useEffect(() => { loadTickets(); }, [filters]);

  const handleStatusChange = async (id, status) => {
    await updateTicket(id, { status });
    loadTickets();
  };

  return (
    <div>
      <h2>Tickets</h2>
      <ul>
        {tickets.map(t => (
          <li key={t.id}>
            <h3>{t.title}</h3>
            <p>{t.description.slice(0, 100)}...</p>
            <p>Category: {t.category} | Priority: {t.priority} | Status: {t.status}</p>
            {t.status !== "closed" && (
              <button onClick={() => handleStatusChange(t.id, "in_progress")}>
                Mark In Progress
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TicketList;
