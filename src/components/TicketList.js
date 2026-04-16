import React, { useState } from "react";
import TicketItem from "./Ticketitem";

export default function TicketList({ tickets, dispatch }) {
  const [filterPriority, setFilterPriority] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  const filteredTickets = tickets.filter((ticket) => {
    if (filterPriority && ticket.priority !== filterPriority) return false;
    if (filterCategory && ticket.category !== filterCategory) return false;
    return true;
  });

  const priorityOptions = [
    { value: "", label: "All Priorities" },
    { value: "1", label: "Low" },
    { value: "2", label: "Medium" },
    { value: "3", label: "High" },
  ];

  const categoryOptions = [
    { value: "", label: "All Categories" },
    { value: "bug", label: "Bug" },
    { value: "feature", label: "Feature Request" },
    { value: "improvement", label: "Improvement" },
    { value: "task", label: "Task" },
  ];

  return (
    <div className="ticket-list">
      <div className="filters">
        <div className="filter-group">
          <label htmlFor="filter-priority">Filter by Priority:</label>
          <select
            id="filter-priority"
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="filter-select"
          >
            {priorityOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label htmlFor="filter-category">Filter by Category:</label>
          <select
            id="filter-category"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="filter-select"
          >
            {categoryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {filteredTickets.map((ticket) => (
        <TicketItem
          key={ticket.id}
          ticket={ticket}
          dispatch={dispatch}
        ></TicketItem>
      ))}
    </div>
  );
}
