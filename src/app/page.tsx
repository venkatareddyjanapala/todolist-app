"use client";

import { useState } from "react";
import { Task } from "../types"; // import Task interface

const BACKEND_URL = "http://localhost:8080/v1/api/todolist";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskInput, setTaskInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 1️⃣ Get all tasks
  const getTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(BACKEND_URL, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error(res.statusText);
      const data: Task[] = await res.json();
      setTasks(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  // 2️⃣ Add a new task
  const addTask = async () => {
    if (!taskInput.trim()) return;

    try {
      const res = await fetch(`${BACKEND_URL}/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskName: taskInput.trim(),
          status: "TODO",
          createdBy: "JYOTHI6",
        }),
      });
      if (!res.ok) throw new Error(res.statusText);
      const newTask: Task = await res.json();
      setTasks([...tasks, newTask]);
      setTaskInput("");
    } catch (err: any) {
      setError(err.message || "Failed to add task");
    }
  };

  // 3️⃣ Update an existing task
  const updateTask = async (id: number, newTaskName: string) => {
    if (!newTaskName.trim()) return;

    try {
      const res = await fetch(`${BACKEND_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskName: newTaskName }),
      });
      if (!res.ok) throw new Error(res.statusText);
      const updatedTask: Task = await res.json();
      setTasks(tasks.map((t) => (t.id === id ? updatedTask : t)));
    } catch (err: any) {
      setError(err.message || "Failed to update task");
    }
  };

  // 4️⃣ Delete a task
  const deleteTask = async (id: number) => {
    try {
      const res = await fetch(`${BACKEND_URL}/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error(res.statusText);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (err: any) {
      setError(err.message || "Failed to delete task");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">📝 ToDo List</h1>

      {/* Input and Add Button */}
      <div className="flex w-full max-w-md mb-4">
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          className="flex-1 px-4 py-2 rounded-l-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Add a new task..."
        />
        <button
          onClick={addTask}
          className="px-4 py-2 bg-blue-500 text-white rounded-r-md hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      {/* Load tasks button */}
      <button
        onClick={getTasks}
        disabled={loading}
        className="px-4 py-2 bg-green-500 text-white rounded-md mb-4 hover:bg-green-600 disabled:opacity-50"
      >
        {loading ? "Loading..." : "Load Tasks"}
      </button>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* Task List */}
      <ul className="w-full max-w-md">
        {tasks.length === 0 && !loading && (
          <li className="text-gray-500 text-center mt-4">No tasks yet!</li>
        )}

        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center bg-white p-3 mb-2 rounded shadow"
          >
            <span>
              {task.taskName} - {task.status} - {task.createdBy} - {task.startTime}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  const newTaskValue = prompt("Update task", task.taskName);
                  if (newTaskValue) updateTask(task.id, newTaskValue);
                }}
                className="text-yellow-500 hover:text-yellow-700 font-bold"
              >
                ✎
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-500 hover:text-red-700 font-bold"
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
