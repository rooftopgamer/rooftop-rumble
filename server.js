
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3000;

// Rooms storage
const rooms = new Map();

app.get("/", (req, res) => {
  res.send("ROOFTOP RUMBLE SERVER IS ONLINE!");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

function createRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code;

  do {
    code = "";
    for (let i = 0; i < 5; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
  } while (rooms.has(code));

  return code;
}

function leaveRoom(socket) {
  const code = socket.data.roomCode;
  if (!code) return;

  const room = rooms.get(code);

  if (room) {
    room.players = room.players.filter(
      playerId => playerId !== socket.id
    );

    socket.to(code).emit("player-left");

    if (room.players.length === 0) {
      rooms.delete(code);
    } else {
      io.to(code).emit("room-update", {
        players: room.players.length
      });
    }
  }

  socket.leave(code);
  socket.data.roomCode = null;
}

io.on("connection", (socket) => {
  console.log("Player connected:", socket.id);

  socket.on("create-room", (callback) => {
    leaveRoom(socket);

    const code = createRoomCode();

    rooms.set(code, {
      players: [socket.id]
    });

    socket.join(code);
    socket.data.roomCode = code;

    if (typeof callback === "function") {
      callback({
        success: true,
        code,
        players: 1
      });
    }
  });

  socket.on("join-room", (code, callback) => {
    leaveRoom(socket);

    code = String(code || "").trim().toUpperCase();
    const room = rooms.get(code);

    if (!room) {
      if (typeof callback === "function") {
        callback({
          success: false,
          message: "Room not found"
        });
      }
      return;
    }

    if (room.players.length >= 2) {
      if (typeof callback === "function") {
        callback({
          success: false,
          message: "Room is full"
        });
      }
      return;
    }

    room.players.push(socket.id);
    socket.join(code);
    socket.data.roomCode = code;

    io.to(code).emit("room-update", {
      players: room.players.length
    });

    if (typeof callback === "function") {
      callback({
        success: true,
        code,
        players: room.players.length
      });
    }

    socket.to(code).emit("player-joined");
  });

  // Relay game messages to the other player in the room.
  socket.on("game-event", (data) => {
    const code = socket.data.roomCode;
    if (!code || !rooms.has(code)) return;

    socket.to(code).emit("game-event", data);
  });

  socket.on("leave-room", () => {
    leaveRoom(socket);
  });

  socket.on("disconnect", () => {
    console.log("Player disconnected:", socket.id);
    leaveRoom(socket);
  });
});

server.listen(PORT, () => {
  console.log(`ROOFTOP RUMBLE server running on port ${PORT}`);
});
