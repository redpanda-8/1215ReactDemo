import { useState } from "react";

const NewTask = ({ onSave, onCancel }) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !date) {
      return;
    }

    onSave({
      title: title.trim(),
      date,
      completed: false, // svarbu
    });

    setTitle("");
    setDate("");
  };

  return (
    <form className="card card-body mb-3" onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label" htmlFor="taskTitle">
          Pavadinimas
        </label>
        <input
          id="taskTitle"
          className="form-control"
          type="text"
          placeholder="Užduoties pavadinimas"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label" htmlFor="taskDate">
          Data
        </label>
        <input
          id="taskDate"
          className="form-control"
          type="date"
          required
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="d-flex gap-2">
        <button className="btn btn-success" type="submit">
          Saugoti
        </button>
        <button
          className="btn btn-outline-secondary"
          type="button"
          onClick={onCancel}
        >
          Atšaukti
        </button>
      </div>
    </form>
  );
};

export default NewTask;
