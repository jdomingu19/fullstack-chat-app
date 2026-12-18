// Full-Stack Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ auth.route.js

// Module dependencies
import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
  checkAuth,
  login,
  logout,
  signup,
  updateProfile,
} from "../controllers/auth.controller.js";

// Create Express router
const router = express.Router();

// User registration POST route
router.post("/signup", signup);

// User login POST route
router.post("/login", login);

// User logout POST route
router.post("/logout", logout);

// Profile update PUT route
router.put("/update-profile", protectRoute, updateProfile);

// Authentication check GET route
router.get("/check", protectRoute, checkAuth);

// Export application router
export default router;
