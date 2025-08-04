import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  getTodos,
  createTodo,
  deleteTodo,
  updateTodo,
} from "../../store/slices/TodoSlice";
import { toggleAddTodoModal } from "../../store/slices/ModalSlice";
import AddTodo from "../../components/todo/addTodo";
import TodoList from "../../components/todo/todoList";

const Todo = () => {
  const dispatch = useDispatch();
  const { todos, loading, error } = useSelector((state) => state.todos);
  const { addTodoModal } = useSelector((state) => state.modal);

  const toggleForm = () => {
    dispatch(toggleAddTodoModal());
  };

  useEffect(() => {
    dispatch(getTodos())
      .unwrap()
      .catch((err) => {
        console.error("Error fetching todos:", err);
      });
  }, [dispatch]);

  const handleAddTodo = async (values) => {
    console.log(values);
    try {
      const newTodo = await dispatch(createTodo(values)).unwrap();
      console.log("New Todo:", newTodo);
      return newTodo;
    } catch (err) {
      console.error("Error creating new todo:", err);
    }
  };
  const handleDeleteTodo = async (id) => {
    try {
      await dispatch(deleteTodo(id)).unwrap();
      console.log("Todo deleted successfully");
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };
  
  const handleUpdateTodo = async (id, values) => {
    try {
      const updatedTodo = await dispatch(
        updateTodo({ todoId: id, ...values })
      ).unwrap();
      console.log("Todo updated successfully:", updatedTodo);
      return updatedTodo;
    } catch (err) {
      console.error("Error updating todo:", err);
    }
  };

  return (
    <div>
      <h1>Todo App</h1>
      <button onClick={toggleForm}>Add Todo</button>
      {addTodoModal && (
        <AddTodo handleAddTodo={handleAddTodo} togleForm={toggleForm} />
      )}
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      <TodoList
        todos={todos}
        onDelete={handleDeleteTodo}
        onEdit={handleUpdateTodo}
      />
    </div>
  );
};

export default Todo;
