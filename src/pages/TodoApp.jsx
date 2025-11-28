import React from "react";
import { useContext } from "react";
import { todoContext } from "../MainContext";
import { useState } from "react";

const TodoApp = () => {
  const { todos, setTodos } = useContext(todoContext);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = () => {
    if (!title) {
      alert("Please provite title or todo");
      return;
    }
    if (editId) {
      const updatedTodos = todos.map((todo) =>
        todo.id === editId ? { ...todo, title: title } : todo
      );
      setTodos(updatedTodos);
      setEditId(null);
      setTitle("");
      localStorage.setItem("novtodos", JSON.stringify(updatedTodos));
      return;
    }

    const newTodos = {
      id: Date.now().toString(),
      title,
      completed: false,
    };
    const finalTodos = [...todos, newTodos];
    setTodos(finalTodos);
    setTitle("");
    localStorage.setItem("novtodos", JSON.stringify(finalTodos));
  };

  const handleDelete = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
    localStorage.setItem("novtodos", JSON.stringify(updatedTodos));
  };
  const handleupdateTodo = (todo) => {
    setEditId(todo.id);
    setTitle(todo.title);
  };
  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", padding: "20px" }}>
    <h2 style={{ marginBottom: "10px" }}>Edit this app 1st time 23.39pm</h2>
    <h2 style={{ marginBottom: "10px" }}>Edit this app 2nd time 23.42pm</h2>
      <h2 style={{ marginBottom: "10px" }}>Todo App</h2>
      <div style={{ display: "flex", gap: "10px",marginBottom:"10px" }}>
        <input
          type="text"
          placeholder="Enter title or todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flex: 1,textAlign:"center" }}
        />
        <button
          style={{
            padding: "10px",
            background: "blue",
            color: "wheat",
            border: "none",
          }}
          onClick={handleSubmit}
        >
          {editId ? "update" : "Create"}
        </button>
      </div>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr style={{ background: "#f5f5f5" }}>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Task</th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {todos.length === 0 ? (
            <tr>
              <td>no todos found</td>
            </tr>
          ) : (
            todos &&
            todos.map((todo) => (
              <tr key={todo.id}>
                <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                  {todo.title}
                </td>
                <td
                  style={{
                    border: "1px solid #ccc",
                    padding: "10px",
                    textAlign: "center",
                  }}
                >
                  <button
                    style={{
                      padding: "10px",
                      background: "green",
                      color: "wheat",
                      border: "none",
                      marginRight: "10px",
                    }}
                    onClick={() => handleupdateTodo(todo)}
                  >
                    Edit
                  </button>
                  <button
                    style={{
                      padding: "10px",
                      background: "red",
                      color: "wheat",
                      border: "none",
                    }}
                    onClick={() => handleDelete(todo.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TodoApp;
