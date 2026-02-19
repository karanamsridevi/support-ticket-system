import React from "react";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import TicketStats from "./components/TicketStats";

const App = () => {
  return (
    <div>
      <h1>Support Ticket System</h1>
      <TicketForm onTicketCreated={() => window.location.reload()} />
      <TicketList />
      <TicketStats />
    </div>
  );
};

export default App;
