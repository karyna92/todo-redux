const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new Schema({
  firstName: {
    type: String,
  },
  lastName: {
    type: String,
  },
  avatar: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: (value) =>
        /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/.test(value),
    },
  },
  password: {
    type: String,
    required: function () {
      return !this.firebaseUid;
    },
  },
  firebaseUid: {
    type: String,
    unique: true,
    sparse: true,
  },
  todos: [{ type: Schema.Types.ObjectId, ref: "Todo" }],
});

const User = mongoose.model("User", userSchema);

module.exports = User;
