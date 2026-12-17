// Full-Stack Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ socket.js

// ?
import { Server } from "socket.io";
import http from "http";
import express from "express";

// ?
const app = express();
const server = http.createServer(app);

// ?
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173"],
  },
});

// ?
export const getReceiverSocketID = (userID) => {
  return userSocketMap[userID];
};

// To store online users
const userSocketMap = {}; // { userID: socketID }

// ?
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

// ?
export { io, app, server };
