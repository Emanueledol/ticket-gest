import React from "react";

export default function TicketItem({ ticket, dispatch }) {
  const priorityClass = {
    1: "priority-low",
    2: "priority-medium",
    3: "priority-high",
  };

  const priorityLabels = {
    1: "Low",
    2: "Medium",
    3: "High",
  };

  const { id, title, description, priority } = ticket;

  return (
    <div className="ticket-item">
      <div className={`priority-dot ${priorityClass[priority]}`}></div>

      <div className="ticket-meta">
        <h3>{title}</h3>
        <span className="ticket-priority">{priorityLabels[priority]}</span>
      </div>

      <p>{description}</p>

      <div className="ticket-actions">
        <button
          type="button"
          className="button tertiary"
          onClick={() => dispatch({ type: "SET_EDITING_TICKET", payload: ticket })}
        >
          Edit
        </button>
        <button
          type="button"
          className="button secondary"
          onClick={() => dispatch({ type: "DELETE_TICKET", payload: { id } })}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
