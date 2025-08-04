const {User, Todo } = require("../models");


// Create a new todo
exports.createTodo = async (req, res) => {
  const userId = req.user.id; 

  try {
   const todo = new Todo({ ...req.body, userId });
    const savedTodo = await todo.save();

    // Update the user’s todos array
    await User.findByIdAndUpdate(userId, {
      $push: { todos: savedTodo._id },
    });

    res.status(201).json(savedTodo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all todos
exports.getTodos = async (req, res) => {
const userId = req.user.id

  try {
   const todos = await Todo.find({ userId });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// Update a todo
exports.updateTodo = async (req, res) => {
  try {
    const updatedTodo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedTodo)
      return res.status(404).json({ message: "Todo not found" });
    res.json(updatedTodo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const todoId = req.params.id;
  
    const todo = await Todo.findById(todoId);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    const userId = todo.userId;
    await Todo.findByIdAndDelete(todoId);
   
    if (userId) {
      await User.findByIdAndUpdate(userId, {
        $pull: { todos: todoId },
      });
    }

    res.json({ message: "Todo deleted" });
  } catch (err) {
    console.error("Error deleting todo:", err);
    res.status(500).json({ message: err.message });
  }
};


