const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// serve index.html and related files from this folder
app.use(express.static(path.join(__dirname)));

io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  // handle chat messages
  socket.on("chat message", (msg) => {
    io.emit("chat message", msg); // send to all users
  });

  // handle clear chat
  socket.on("clear chat", () => {
    io.emit("clear chat"); // notify all users to clear their UI
  });

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

server.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
