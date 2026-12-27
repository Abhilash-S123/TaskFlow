import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";

const signup = async (req, res, next) => {
  try {
    const { email, userName, password } = req.body;
    console.log('data',email, userName, password);
    
    if (!email || !userName || !password) {
      const error = new Error("Missing credentials");
      error.statusCode = 400;
      throw error;
    }

    const user = await User.findOne({ email });
 
    if (user) {
      const error = new Error("Account already exist");
      error.statusCode = 400;
      throw error;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      userName,
      email,
      password: hashedPassword,
    });
    const userId = newUser._id;
    const token = jwt.sign({ userId }, process.env.JWT_SECRET);

    const userData = newUser.toObject();
    delete userData.password;

    res.status(201).json({
      status: true,
      userData: userData,
      userId,
      token,
      message: "Account created successfully",
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      const error = new Error("Email not found");
      error.statusCode = 404;
      throw error;
    }
console.log(password, user.password);

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      const error = new Error("Incorrect password");
      error.statusCode = 404;
      throw error;
    }
    
    const userId = user._id
    const token = jwt.sign({userId}, process.env.JWT_SECRET);
    res.json({ status: true, token, message: "Login successful", userId });

  } catch (error) {
    next(error);
  }
};

export { signup, login }; 
