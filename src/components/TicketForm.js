import React, { useEffect, useState } from "react";

export default function TicketForm({ dispatch, editingTicket }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("1");
  const [category, setCategory] = useState("bug");

  useEffect(() => {
    if (editingTicket) {
      setTitle(editingTicket.title);
      setDescription(editingTicket.description);
      setPriority(editingTicket.priority);
      setCategory(editingTicket.category || "bug");
    } else {
      clearForm();
    }
  }, [editingTicket]);

  const priorityLabels = {
    1: "Low",
    2: "Medium",
    3: "High",
  };

  const categoryOptions = [
    { value: "bug", label: "Bug" },
    { value: "feature", label: "Feature Request" },
    { value: "improvement", label: "Improvement" },
    { value: "task", label: "Task" },
  ];

  const clearForm = () => {
    setTitle("");
    setDescription("");
    setPriority("1");
    setCategory("bug");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const ticketData = {
      id: editingTicket ? editingTicket.id : new Date().toISOString(),
      title,
      description,
      priority: priority,
      category,
    };

    dispatch({
      type: editingTicket ? "UPDATE_TICKET" : "ADD_TICKET",
      payload: ticketData,
    });

    clearForm();
  };

  const handleCancel = () => {
    dispatch({ type: "CLEAR_EDITING_TICKET" });
    clearForm();
  };

  return (
    <form onSubmit={handleSubmit} className="ticket-form">
      <div className="form-row">
        <label htmlFor="ticket-title">Title</label>
        <input
          id="ticket-title"
          type="text"
          value={title}
          className="form-input"
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-row">
        <label htmlFor="ticket-description">Description</label>
        <textarea
          id="ticket-description"
          value={description}
          className="form-input"
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="form-row">
        <label htmlFor="ticket-category">Category</label>
        <select
          id="ticket-category"
          value={category}
          className="form-input"
          onChange={(e) => setCategory(e.target.value)}
        >
          {categoryOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <fieldset className="priority-fieldset">
        <legend>Priority</legend>
        <div className="priority-options">
          {Object.entries(priorityLabels).map(([value, label]) => (
            <label key={value} className="priority-label">
              <input
                type="radio"
                name="priority"
                value={value}
                checked={priority === value}
                onChange={(e) => setPriority(e.target.value)}
                className="priority-input"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <button type="submit" className="button primary">
        {editingTicket ? "Update Ticket" : "Submit Ticket"}
      </button>

      {editingTicket && (
        <button
          type="button"
          className="button secondary"
          onClick={handleCancel}
        >
          {" "}
          Cancel
        </button>
      )}
    </form>
  );
}
