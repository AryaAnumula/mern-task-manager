import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  logoutUser,
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/api";
import TaskItem from "../components/TaskItem";
import toast, { Toaster } from "react-hot-toast";

function Dashboard() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const res = await getTasks();
      setTasks(res.tasks || []);
    } catch {
      toast.error("Error loading tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logoutUser();
    toast.success("Logged out");
    navigate("/login");
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error("Title required");
      return;
    }

    try {
      setCreating(true);
      await createTask(formData.title, formData.description);
      setFormData({ title: "", description: "" });
      toast.success("Task created");
      loadTasks();
    } catch {
      toast.error("Error creating task");
    } finally {
      setCreating(false);
    }
  };

  const handleUpdateTask = async (id, updates) => {
    try {
      await updateTask(id, updates);
      toast.success("Task updated");
      loadTasks();
    } catch {
      toast.error("Update failed");
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      toast.success("Task deleted");
      loadTasks();
    } catch {
      toast.error("Delete failed");
    }
  };

  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.filter((t) => !t.completed).length;

  return (
    <div className="dashboard-page">
      <Toaster />

      {/* HEADER */}
      <header className="dash-header">
        <h1>Task Manager</h1>
        <div className="header-right">
          {user && <span>Hello, {user.name}</span>}
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </header>

      <main className="dash-main">
        {/* Stats */}
        <div className="stats-box">
          <div className="stat">
            <p>Total</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat">
            <p>Completed</p>
            <h2>{completed}</h2>
          </div>

          <div className="stat">
            <p>Pending</p>
            <h2>{pending}</h2>
          </div>
        </div>

        {/* Create Task */}
        <div className="task-form-box">
          <h2>Create Task</h2>

          <form onSubmit={handleCreateTask} className="task-form">
            <label>Title *</label>
            <input
              name="title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Enter task title"
            />

            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Optional description"
            />

            <button disabled={creating}>
              {creating ? "Creating..." : "Add Task"}
            </button>
          </form>
        </div>

        {/* Task List */}
        <div className="task-list-box">
          <h2>My Tasks</h2>

          {loading ? (
            <p className="loading-text">Loading...</p>
          ) : tasks.length === 0 ? (
            <p className="empty-text">No tasks yet</p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <TaskItem
                  key={task._id}
                  task={task}
                  onUpdate={handleUpdateTask}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
