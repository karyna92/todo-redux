
const { Router } = require("express");
const todoController = require("../controllers/todoController");
const {checkToken} = require("../middlewares/checkToken");
 
const todoRouter = Router()

todoRouter
  .route("/")
  .post(checkToken, todoController.createTodo)
  .get(checkToken, todoController.getTodos);

todoRouter
  .route("/:id")
  .put(checkToken, todoController.updateTodo)
  .delete(checkToken, todoController.deleteTodo);

module.exports = todoRouter;
