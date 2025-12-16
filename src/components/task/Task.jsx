import "./task.scss";

const Task = ({ title, date, completed, onToggleDone, onDelete }) => {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <span className={completed ? "task-title done" : "task-title"}>
          {title}
        </span>
        <span className="date ms-2">{date}</span>
      </div>

      <div className="d-flex gap-2">
        <button
          className={completed ? "btn btn-outline-success" : "btn btn-success"}
          type="button"
          onClick={onToggleDone}
        >
          Užduotis atlikta
        </button>

        <button className="btn btn-danger" type="button" onClick={onDelete}>
          Šalinti
        </button>
      </div>
    </li>
  );
};

export default Task;
