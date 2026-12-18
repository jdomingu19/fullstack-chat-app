// Full-Stack Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ message.route.js

// Module dependencies
import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
  getMessages,
  getUsersForSidebar,
  sendMessage,
} from "../controllers/message.controller.js";

// Create Express router
const router = express.Router();

// Sidebar users GET route
router.get("/users", protectRoute, getUsersForSidebar);

// Conversation GET route
router.get("/:id", protectRoute, getMessages);

// Send message POST route
router.post("/send/:id", protectRoute, sendMessage);

// Export application router
export default router;
