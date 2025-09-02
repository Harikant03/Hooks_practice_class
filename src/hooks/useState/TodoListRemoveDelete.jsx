import React, { useState } from "react";

export default function TodoList() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim() === "") return;

    const newTodos = [...todos, input]; 
    setTodos(newTodos);

    localStorage.setItem("todos", JSON.stringify(newTodos)); 
    setInput(""); 
  };

  const removeTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);

    localStorage.setItem("todos", JSON.stringify(newTodos)); 
  };

  const refreshTodos = () => {
    setTodos([...todos]); 
    {/*localStorage.removeItem("todos");*/} 
  };

  return (
    <div className="p-4">
      <h2 style={{ color: "red" }}>Todo List</h2>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter todo"
        onKeyDown={(e) => e.key === "Enter" && addTodo()}
        style={{ padding: "6px", marginRight: "8px" }}
      />

      <button
        onClick={addTodo}
        style={{
          backgroundColor: "green",
          color: "white",
          padding: "6px 12px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginRight: "8px",
        }}
      >
        Add
      </button>

      <button
        onClick={refreshTodos}
        style={{
          backgroundColor: "orange",
          color: "white",
          padding: "6px 12px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Refresh
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "16px" }}>
        {todos.map((todo, index) => (
          <li
            key={index}
            style={{
              marginBottom: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "300px",
            }}
          >
            <span>{todo}</span>
            <button
              style={{
                backgroundColor: "blue",
                color: "white",
                padding: "6px 12px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
              onClick={() => removeTodo(index)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
