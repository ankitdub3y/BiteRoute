import express from "express";

import {
  registerUser,
  loginUser,
  getUserProfile
} from "../controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Register route
router.post("/register", registerUser);

// Login route
router.post("/login", loginUser);

// Protected profile route
router.get("/profile", authMiddleware, getUserProfile);

export default router;