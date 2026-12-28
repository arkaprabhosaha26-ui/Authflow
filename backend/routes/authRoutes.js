
import express from "express";

import {
  signUp,
  login,
  logout,
  getCurrentUser,
} from "../controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const authRouter = express.Router();

// Authentication routes
authRouter.post("/signup", signUp);
authRouter.post("/login", login);
authRouter.post("/logout", logout);

// Protected route
authRouter.get("/me", authMiddleware, getCurrentUser);

export default authRouter;
