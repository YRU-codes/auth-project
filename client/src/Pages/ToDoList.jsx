import React, { useState, useEffect } from "react";
import axios from "axios";
import { getTodos, createTodo, updateTodo, deleteTodo } from "../api/todoApi";

const TodoPage = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdd = async () => {
    if (!newTodo.trim()) return;
    const todo = await createTodo(newTodo);
    setTodos((prev) => [...prev, todo]);
    setNewTodo("");
  };

  const handleToggle = async (id, completed, title) => {
    await updateTodo(id, { completed: !completed, title });
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !completed } : t))
    );
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  

  return (
    <div style={{ maxWidth: "400px", margin: "60px auto", textAlign: "center" }}>
      <h2>My Todos</h2>
      <div style={{ display: "flex", marginBottom: "20px" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new todo"
          style={{
            flex: 1,
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "4px 0 0 4px",
          }}
        />
        <button
          onClick={handleAdd}
          style={{
            backgroundColor: "#2f54eb",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "0 4px 4px 0",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo._id}
            style={{
              background: "#f7f9fc",
              marginBottom: "10px",
              padding: "10px",
              borderRadius: "6px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              onClick={() => handleToggle(todo._id, todo.completed)}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() => handleDelete(todo._id)}
              style={{
                background: "none",
                border: "none",
                color: "#ff4d4f",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoPage;
