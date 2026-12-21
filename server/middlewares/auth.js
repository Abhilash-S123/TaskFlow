import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import "dotenv/config";

const auth = async (req, res, next) => {
  try {
     console.log("req", req.headers);
    const token = req.headers.token;
    console.log('token:', token);

    const decoded = jwt.verify( 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YjI3ZDc2NGEzMWZjOThiZWU1YzIzNWIiLCJpYXQiOjE3OTc4NTk2OTd9.a1NAs92iwpopeeaDX4g_o5RICVEsNb6IXj-LsLM3JZA', process.env.JWT_SECRET);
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
