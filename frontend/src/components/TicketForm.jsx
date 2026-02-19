import React, { useState } from "react";
import { createTicket, classifyTicket } from "../api";

const TicketForm = ({ onTicketCreated }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [loading, setLoading] = useState(false);

  const handleBlur = async () => {
    if (!description) return;
    setLoading(true);
    try {
      const result = await classifyTicket(description);
      setCategory(result.suggested_category);
      setPriority(result.suggested_priority);
    } catch (err) {
      console.error("LLM classify failed:", err);
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ticket = await createTicket({ title, description, category, priority });
    onTicketCreated(ticket);
    setTitle(""); setDescription(""); setCategory(""); setPriority("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        maxLength={200}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        onBlur={handleBlur}
        required
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)} required>
        <option value="">Select Category</option>
        <option value="billing">Billing</option>
        <option value="technical">Technical</option>
        <option value="account">Account</option>
        <option value="general">General</option>
      </select>
      <select value={priority} onChange={(e) => setPriority(e.target.value)} required>
        <option value="">Select Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option value="critical">Critical</option>
      </select>
      <button type="submit" disabled={loading}>
        {loading ? "Classifying..." : "Submit Ticket"}
      </button>
    </form>
  );
};

export default TicketForm;
