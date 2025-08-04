import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import styles from "./todo.module.scss";

export default function AddTodo({ handleAddTodo, togleForm }) {
  const initialValues = {
    title: "",
    completed: false,
    dueDate: "",
    tags: "",
    priority: "medium",
  };

  const handleSubmit = (values, { resetForm }) => {
    if (!values.title.trim()) {
      alert("Title is required");
      return;
    }

    const newTodo = {
      title: values.title.trim(),
      completed: values.completed,
      dueDate: values.dueDate ? new Date(values.dueDate) : null,
      tags: values.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      priority: values.priority,
    };

    handleAddTodo?.(newTodo);
    resetForm();
    togleForm();
  };

  return (
    <Formik initialValues={initialValues} onSubmit={handleSubmit}>
      {({ values }) => (
        <Form className={styles.todoCard}>
          <h3>Add New Todo</h3>

          <div>
            <label htmlFor="title">Title:</label>
            <Field name="title" type="text" required />
            <ErrorMessage
              name="title"
              component="div"
              className={styles.error}
            />
          </div>

          <div>
            <label htmlFor="completed">Completed:</label>
            <Field name="completed" type="checkbox" />
          </div>

          <div>
            <label htmlFor="dueDate">Due Date:</label>
            <Field name="dueDate" type="date" />
          </div>

          <div>
            <label htmlFor="tags">Tags (comma-separated):</label>
            <Field name="tags" type="text" />
          </div>

          <div>
            <label htmlFor="priority">Priority:</label>
            <Field as="select" name="priority">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </Field>
          </div>

          <button type="submit">Add Todo</button>
        </Form>
      )}
    </Formik>
  );
}
