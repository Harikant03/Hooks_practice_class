import React, { useState, useEffect } from "react";

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  useEffect(() => {
    const savedTasks = localStorage.getItem("myTasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
  }, [tasks]);
  const handleAddTask = () => {
    if (!task.trim()) return;

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = task;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([...tasks, task]);
    }
    setTask("");
  };
  const handleDeleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };
  const handleEditTask = (index) => {
    setTask(tasks[index]);
    setEditIndex(index);
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial, sans-serif",
        alignContent:"center",
        justifyContent:"center",
        height:"100vh"
      }}
    >
      <h2>To-Do List</h2>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task..."
        style={{
          padding: "10px",
          width: "250px",
          border: "1px solid #aaa",
          borderRadius: "5px",
          outline: "none",
        }}
      />

      <button
        onClick={handleAddTask}
        style={{
          marginLeft: "10px",
          padding: "10px 15px",
          border: "none",
          borderRadius: "5px",
          backgroundColor: "#4caf50",
          color: "white",
          cursor: "pointer",
        }}
      >
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {tasks.map((t, i) => (
          <li
            key={i}
            style={{
              margin: "10px auto",
              padding: "10px",
              maxWidth: "300px",
              backgroundColor: "#f5f5f5",
              borderRadius: "5px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>{t}</span>
            <div>
              <button
                onClick={() => handleEditTask(i)}
                style={{
                  marginRight: "10px",
                  padding: "5px 10px",
                  border: "none",
                  borderRadius: "4px",
                  backgroundColor: "#2196f3",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteTask(i)}
                style={{
                  padding: "5px 10px",
                  border: "none",
                  borderRadius: "4px",
                  backgroundColor: "#f44336",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
