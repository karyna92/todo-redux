import React, { useState } from "react";
import styles from "./todo.module.scss";

export default function TodoCard({ todo, onDelete, onEdit }) {
  const { title, completed, dueDate, tags, priority } = todo;

  const [isEditing, setIsEditing] = useState({
    dueDate: false,
    priority: false,
    completed: false,
  });

  const [editValues, setEditValues] = useState({
    dueDate: dueDate || "",
    priority: priority || "medium",
    completed: completed || false,
  });

  const formattedDate = dueDate
    ? new Date(dueDate).toLocaleDateString()
    : "No due date";

  const priorityColors = {
    low: "#4caf50",
    medium: "#ff9800",
    high: "#f44336",
  };

  const handleBlur = (field) => {
    setIsEditing((prev) => ({ ...prev, [field]: false }));
    onEdit(todo._id, { [field]: editValues[field] });
  };

  return (
    <li className={styles.todoCard}>
      <h3
        className={`${styles.todoTitle} ${completed ? styles.completed : ""}`}
      >
        {title}
      </h3>

      {/* Due Date */}
      <p
        onDoubleClick={() =>
          setIsEditing((prev) => ({ ...prev, dueDate: true }))
        }
      >
        <strong>Due:</strong>{" "}
        {isEditing.dueDate ? (
          <input
            type="date"
            value={editValues.dueDate?.split("T")[0] || ""}
            onChange={(e) =>
              setEditValues((prev) => ({
                ...prev,
                dueDate: new Date(e.target.value).toISOString(),
              }))
            }
            onBlur={() => handleBlur("dueDate")}
          />
        ) : (
          formattedDate
        )}
      </p>

      {/* Priority */}
      <p
        onDoubleClick={() =>
          setIsEditing((prev) => ({ ...prev, priority: true }))
        }
      >
        <strong>Priority:</strong>{" "}
        {isEditing.priority ? (
          <select
            value={editValues.priority}
            onChange={(e) =>
              setEditValues((prev) => ({ ...prev, priority: e.target.value }))
            }
            onBlur={() => handleBlur("priority")}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        ) : (
          <span
            className={styles.priority}
            style={{ color: priorityColors[priority] || "#000" }}
          >
            {priority}
          </span>
        )}
      </p>

      {/* Status */}
      <p
        onDoubleClick={() =>
          setIsEditing((prev) => ({ ...prev, completed: true }))
        }
      >
        <strong>Status:</strong>{" "}
        {isEditing.completed ? (
          <select
            value={editValues.completed ? "completed" : "pending"}
            onChange={(e) =>
              setEditValues((prev) => ({
                ...prev,
                completed: e.target.value === "completed",
              }))
            }
            onBlur={() => handleBlur("completed")}
          >
            <option value="pending">Pending ⏳</option>
            <option value="completed">Completed ✅</option>
          </select>
        ) : completed ? (
          "Completed ✅"
        ) : (
          "Pending ⏳"
        )}
      </p>

      {/* Tags */}
      {tags.length > 0 && (
        <p className={styles.tags}>
          <strong>Tags:</strong>{" "}
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </p>
      )}

      <button onClick={() => onDelete(todo._id)}>delete</button>
    </li>
  );
}
