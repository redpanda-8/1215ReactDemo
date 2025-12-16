import { useState } from "react";
import Task from "../task/Task";
import NewTask from "../newTask/NewTask";
import tasksData from "../../tasksData";

const Tasks = () => {
  const [tasks, setTasks] = useState(tasksData);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filterDate, setFilterDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // all | active | completed

  // Pridėti naują užduotį
  const handleAddTask = (taskData) => {
    const taskWithId = { id: Date.now(), ...taskData };
    setTasks((prev) => [taskWithId, ...prev]);
    setIsFormOpen(false);
  };

  // Ištrinti užduotį
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Pažymėti kaip atliktą / ne
  const handleToggleDone = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Filtravimas pagal datą IR statusą
  const filteredTasks = tasks.filter((task) => {
    const matchesDate = filterDate ? task.date === filterDate : true;

    const matchesStatus =
      statusFilter === "all"
        ? true
        : statusFilter === "active"
        ? task.completed === false
        : task.completed === true;

    return matchesDate && matchesStatus;
  });

  return (
    <main>
      {!isFormOpen && (
        <button
          className="btn btn-primary mb-3"
          type="button"
          onClick={() => setIsFormOpen(true)}
        >
          Nauja užduotis
        </button>
      )}

      {isFormOpen && (
        <NewTask
          onSave={handleAddTask}
          onCancel={() => setIsFormOpen(false)}
        />
      )}

      {/* FILTRAI */}
      <div className="card card-body mb-3">
        <div className="row g-2 align-items-end">
          {/* Filtras pagal datą */}
          <div className="col-auto">
            <label className="form-label mb-1" htmlFor="filterDate">
              Filtruoti pagal datą
            </label>
            <input
              id="filterDate"
              type="date"
              className="form-control"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
            />
          </div>

          {/* Filtras pagal statusą */}
          <div className="col-auto">
            <label className="form-label mb-1" htmlFor="statusFilter">
              Rodyti
            </label>
            <select
              id="statusFilter"
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Visos užduotys</option>
              <option value="active">Aktyvios</option>
              <option value="completed">Užbaigtos</option>
            </select>
          </div>

          {/* Reset filtrų */}
          <div className="col-auto">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => {
                setFilterDate("");
                setStatusFilter("all");
              }}
            >
              Rodyti visas
            </button>
          </div>
        </div>
      </div>

      {/* UŽDUOČIŲ SĄRAŠAS */}
      <ul className="list-group">
        {filteredTasks.map((task) => (
          <Task
            key={task.id}
            title={task.title}
            date={task.date}
            completed={task.completed}
            onToggleDone={() => handleToggleDone(task.id)}
            onDelete={() => handleDeleteTask(task.id)}
          />
        ))}
      </ul>
    </main>
  );
};

export default Tasks;
