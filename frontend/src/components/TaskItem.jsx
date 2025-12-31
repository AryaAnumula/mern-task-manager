import React, { useState } from "react";

function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description || "",
  });

  const handleSave = () => {
    if (!editData.title.trim()) {
      alert("Title cannot be empty");
      return;
    }
    onUpdate(task._id, editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      title: task.title,
      description: task.description || "",
    });
    setIsEditing(false);
  };

  return (
    <div className={`task-card ${task.completed ? "task-done" : ""}`}>
      {isEditing ? (
        <>
          <input
            className="task-input"
            value={editData.title}
            onChange={(e) =>
              setEditData({ ...editData, title: e.target.value })
            }
          />

          <textarea
            className="task-input"
            value={editData.description}
            onChange={(e) =>
              setEditData({ ...editData, description: e.target.value })
            }
          />

          <div className="task-actions">
            <button className="btn-save" onClick={handleSave}>
              Save
            </button>
            <button className="btn-cancel" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <h3 className="task-title">
            {task.title}
          </h3>

          {task.description && (
            <p className="task-desc">{task.description}</p>
          )}

          <p className="task-status">
            Status: <strong>{task.completed ? "Completed" : "Pending"}</strong>
          </p>

          <div className="task-actions">
            <button
              className="btn-toggle"
              onClick={() =>
                onUpdate(task._id, { completed: !task.completed })
              }
            >
              {task.completed ? "Mark Pending" : "Mark Done"}
            </button>

            <button className="btn-edit" onClick={() => setIsEditing(true)}>
              Edit
            </button>

            <button
              className="btn-delete"
              onClick={() => onDelete(task._id)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskItem;
