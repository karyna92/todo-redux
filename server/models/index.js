require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./User");
const Todo = require("./Todo");
const RefreshToken = require("./RefreshToken");

async function start() {
  await mongoose.connect(process.env.DB).catch((err) => {
    console.log(`Connect failed: ${err.message}`);
  });
}
start();

module.exports = { User, Todo ,RefreshToken };
