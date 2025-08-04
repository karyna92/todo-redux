import React from "react";
import TodoCard from "./todoCard";
import styles from "./todo.module.scss";

export default function TodoList({ todos, onDelete, onEdit }) {
  if (!todos || todos.length === 0) {
    return <p>No todos found.</p>;
  }

  return (
    <ul className={styles.todoList}>
      {todos.map((todo) => (
        <TodoCard
          key={todo._id || todo.id}
          todo={todo}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

