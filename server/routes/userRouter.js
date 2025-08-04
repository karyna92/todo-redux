
const { Router } = require("express");
const userController = require("../controllers/userController");
const {checkToken} = require("../middlewares/checkToken");
const {hashPass }= require("../middlewares/hashPassword");

const userRouter =Router()

userRouter.post("/register", hashPass, userController.register);
userRouter.post("/login", userController.login);

userRouter.get("/", checkToken, userController.checkAuth);

userRouter.post("/refresh", userController.refreshSession);

module.exports = userRouter;
