// server/config/socket.js
// Manages real-time jam room events via Socket.io

const { Server } = require("socket.io");

let io;

const initSocket = (server) => {
  io = new Server(server, {
    cors: { origin: process.env.CLIENT_URL, methods: ["GET", "POST"] },
  });

  io.on("connection", (socket) => {
    console.log(`🎸 Socket connected: ${socket.id}`);

    // User joins a jam room
    socket.on("join-room", ({ roomId, userId }) => {
      socket.join(roomId);
      socket.to(roomId).emit("user-joined", { userId, socketId: socket.id });
      console.log(`User ${userId} joined room ${roomId}`);
    });

    // WebRTC signaling: forward offer/answer/ice between peers
    socket.on("offer", ({ roomId, offer }) => {
      socket.to(roomId).emit("offer", { offer, from: socket.id });
    });

    socket.on("answer", ({ roomId, answer }) => {
      socket.to(roomId).emit("answer", { answer, from: socket.id });
    });

    socket.on("ice-candidate", ({ roomId, candidate }) => {
      socket.to(roomId).emit("ice-candidate", { candidate, from: socket.id });
    });

    // Chat inside jam room
    socket.on("jam-message", ({ roomId, message, sender }) => {
      io.to(roomId).emit("jam-message", { message, sender });
    });

    socket.on("disconnect", () => {
      console.log(`🔌 Socket disconnected: ${socket.id}`);
    });
  });

  return io;
};

const getIO = () => io;

module.exports = { initSocket, getIO };
