import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import "dotenv/config";

const auth = async (req, res, next) => {
  try {
     console.log("headerstoken", req.headers.token);
    const token = req.headers.token;
    console.log('token:', token);

    const decoded = jwt.verify( token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    console.log(user);

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    req.user = user; 
    next();
  } catch (error) {
    next(error);
  }
};

export default auth;
