// Full-Stack Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ socket.js

// Module dependencies
import { Server } from "socket.io";
import http from "http";
import express from "express";

// Initialise Express application
const app = express();
// Create HTTP server
// Create HTTP server
const server = http.createServer(app);

// Configure Socket.IO server
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173"],
  },
});

// Resolve receiver socket identifier
export const getReceiverSocketID = (userID) => {
  return userSocketMap[userID];
};

// To store online users
const userSocketMap = {}; // { userID: socketID }

// Handle socket connections
io.on("connection", (socket) => {
  console.log("A user connected", socket.id);

  const userID = socket.handshake.query.userID;
  if (userID) userSocketMap[userID] = socket.id;

  // Send events to all the connected clients
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    console.log("A user disconnected", socket.id);
    delete userSocketMap[userID];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

// Export shared server modules
export { io, app, server };
