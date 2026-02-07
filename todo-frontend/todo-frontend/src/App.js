import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  // API base URL
  const API_URL = "http://localhost:8080/api/todos"; //base URL

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  // Fetch all todos
  const fetchTodos = async () => {
    try {
      const response = await axios.get(API_URL);
      setTodos(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  // Add new todo
  const addTodo = async () => {
    if (newTodo.trim() === "") return;

    try {
      const todo = { title: newTodo, completed: false };
      await axios.post(API_URL, todo);
      setNewTodo("");
      fetchTodos(); // Refresh list
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  // Toggle todo completion
  const toggleTodo = async (id, completed, title) => {
    try {
      const updatedTodo = { title, completed: !completed };
      await axios.put(`${API_URL}/${id}`, updatedTodo);
      fetchTodos(); // Refresh list
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTodos(); // Refresh list
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  return (
    <div className="app">
      <h1>Hey there, Task Buddy!</h1>
      <h3>Let's turn those "to-dos" into "ta-das!"</h3>

      {/* Add Todo Form */}
      <div className="add-todo">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="What needs to be done?"
          onKeyPress={(e) => e.key === "Enter" && addTodo()}
        />
        <button onClick={addTodo}>Add Todo</button>
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {todos.length === 0 ? (
          <p>No todos yet. Add one above!</p>
        ) : (
          <ul>
            {todos.map((todo) => (
              <li key={todo.id} className={todo.completed ? "completed" : ""}>
                <span
                  className="todo-text"
                  onClick={() =>
                    toggleTodo(todo.id, todo.completed, todo.title)
                  }
                >
                  {todo.completed ? "✓ " : "○ "} {todo.title}
                </span>
                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Stats */}
      <div className="stats">
        <p>
          Total: {todos.length} | Completed:{" "}
          {todos.filter((t) => t.completed).length} | Pending:{" "}
          {todos.filter((t) => !t.completed).length}
        </p>
      </div>
    </div>
  );
}

export default App;
