import React, { useEffect, useState } from "react";
import { fetchStats } from "../api";

const TicketStats = () => {
  const [stats, setStats] = useState(null);

  const loadStats = async () => {
    const data = await fetchStats();
    setStats(data);
  };

  useEffect(() => { loadStats(); }, []);

  if (!stats) return <p>Loading stats...</p>;

  return (
    <div>
      <h2>Statistics</h2>
      <p>Total Tickets: {stats.total_tickets}</p>
      <p>Open Tickets: {stats.open_tickets}</p>
      <p>Avg Tickets per Day: {stats.avg_tickets_per_day}</p>
      <h3>Priority Breakdown</h3>
      <ul>{Object.entries(stats.priority_breakdown).map(([k, v]) => <li key={k}>{k}: {v}</li>)}</ul>
      <h3>Category Breakdown</h3>
      <ul>{Object.entries(stats.category_breakdown).map(([k, v]) => <li key={k}>{k}: {v}</li>)}</ul>
    </div>
  );
};

export default TicketStats;
