const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/health", (req, res) => {
  res.send("ROOFTOP RUMBLE SERVER IS ONLINE!");
});

const rooms = {};

function makeCode() {
  return Math.random().toString(36).substring(2, 7).toUpperCase();
}

io.on("connection", (socket) => {
  socket.on("create-room", () => {
    let code = makeCode();
    while (rooms[code]) code = makeCode();

    rooms[code] = [socket.id];
    socket.join(code);
    socket.emit("room-created", code);
  });

  socket.on("join-room", (code) => {
    code = String(code || "").toUpperCase();

    if (!rooms[code]) {
      socket.emit("room-error", "Room not found");
      return;
    }

    if (rooms[code].length >= 2) {
      socket.emit("room-error", "Room is full");
      return;
    }

    rooms[code].push(socket.id);
    socket.join(code);
    io.to(code).emit("player-joined", rooms[code].length);
  });

  socket.on("game-event", (data) => {
    const code = String(data?.roomCode || "").toUpperCase();

    if (rooms[code]?.includes(socket.id)) {
      socket.to(code).emit("game-event", data);
    }
  });

  socket.on("disconnect", () => {
    for (const code of Object.keys(rooms)) {
      if (rooms[code].includes(socket.id)) {
        delete rooms[code];
        io.to(code).emit("player-left");
      }
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, "0.0.0.0", () => {
  console.log("ROOFTOP RUMBLE SERVER IS ONLINE!");
});
