const {User, RefreshToken }= require("../models");
const bcrypt = require("bcrypt");
const { generateTokens } = require("../helpers/generateTokens");
const { verifyRefreshToken } = require("../services/createUserToken");

exports.register = async (req, res) => {
  try {
    const { email } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already in use" });
    }

    // Create and save user
    const user = new User(req.body);
    await user.save();

    await user.populate("todos");

    // Create tokens
    const tokens = await generateTokens(user);

    res.status(201).json({
      message: "User registered successfully",
      tokens,
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Create  tokens
 const tokens = await generateTokens(user);

   res.json({ tokens, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


//auth user 
module.exports.checkAuth = async (req, res, next) => {
  try {
    const { userId} = req.tokenPayload;

    const foundUser = await User.findById(userId).populate("todos");

    if (!foundUser) {
      throw new NotFoundError("User not found");
    }

    res.status(200).send({ data: foundUser });
  } catch (error) {
    next(error);
  }
};


///refresh tokens

module.exports.refreshSession = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
       return res.status(403).json({ message: "Refresh token missing" });
    }

    let payload;
    try {
      payload = await verifyRefreshToken(refreshToken);
    } catch (error) {
        return res
          .status(403)
          .json({ message: "Invalid or expired refresh token" });
  
    }

    const user = await User.findById(payload.userId);

    const existingToken = await RefreshToken.findOne({
      token: refreshToken,
      userId: user._id,
    });

    if (!existingToken) {
         return res
           .status(401)
           .json({ message: "Refresh token not recognized" });
    }

    await RefreshToken.deleteOne({ _id: existingToken._id });

    const tokens = await generateTokens(user);
    console.log(tokens);
    res.status(200).send({ tokens });
  } catch (error) {
    next(error);
  }
};