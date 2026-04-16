import React from "react";
import TicketItem from "./Ticketitem";

export default function TicketList({ tickets, dispatch }) {
  const priorityColors = {
    1: "priority-low",
    2: "priority-medium",
    3: "priority-high",
  };

  return (
    <div className="ticket-list">
      {tickets.map((ticket) => (
        <TicketItem
          key={ticket.id}
          ticket={ticket}
          dispatch={dispatch}
        ></TicketItem>
      ))}
    </div>
  );
}
