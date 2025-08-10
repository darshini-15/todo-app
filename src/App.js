import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, task: "Pay Electricity Bill", date: "2025-08-12", time: "10:00 AM" },
    { id: 2, task: "Refill Gas Cylinder", date: "2025-08-14", time: "2:30 PM" },
    { id: 3, task: "Buy Groceries", date: "2025-08-15", time: "5:00 PM" },
    { id: 4, task: "Doctor Appointment", date: "2025-08-16", time: "9:00 AM" },
    { id: 5, task: "Pay Internet Bill", date: "2025-08-18", time: "11:45 AM" }
  ]);

  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!task || !date || !time) return alert("Please fill all fields");

    const newTask = {
      id: todos.length + 1,
      task,
      date,
      time
    };

    setTodos([...todos, newTask]);
    setTask("");
    setDate("");
    setTime("");
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">My To-Do List</h1>

      {/* Add Task Form */}
      <form className="mb-4" onSubmit={handleAddTask}>
        <div className="row g-2">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Task name"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="time"
              className="form-control"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-success w-100">
              Add Task
            </button>
          </div>
        </div>
      </form>

      {/* Task List */}
      <ul className="list-group">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              <strong>{todo.task}</strong>
              <br />
              <small className="text-muted">
                {todo.date} at {todo.time}
              </small>
            </div>
            <span className="badge bg-primary rounded-pill">Pending</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
