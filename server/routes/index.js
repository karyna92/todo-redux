const { Router } = require("express");
const todoRouter = require("./todoRouter");
const userRouter = require("./userRouter");


const router = Router();

router.use("/todo", todoRouter);
router.use("/user", userRouter);

module.exports = router;