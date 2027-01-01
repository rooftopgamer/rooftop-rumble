const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

const rooms = new Map();

io.on("connection", socket => {
  socket.on("create-room", callback => {
    let id;
    do {
      id = Math.random().toString(36).slice(2, 8).toUpperCase();
    } while (rooms.has(id));

    rooms.set(id, { players: [socket.id] });
    socket.join(id);
    socket.data.room = id;
    socket.data.player = 1;

    callback({ success: true, roomId: id, player: 1 });
  });

  socket.on("join-room", (id, callback) => {
    const room = rooms.get(String(id || "").toUpperCase());

    if (!room) return callback({ success: false, message: "Room not found" });
    if (room.players.length >= 2) return callback({ success: false, message: "Room full" });

    room.players.push(socket.id);
    socket.join(id);
    socket.data.room = id;
    socket.data.player = 2;

    callback({ success: true, roomId: id, player: 2 });
    io.to(id).emit("player-joined");
  });

  socket.on("game-event", data => {
    if (socket.data.room) {
      socket.to(socket.data.room).emit("game-event", {
        player: socket.data.player,
        data
      });
    }
  });

  socket.on("disconnect", () => {
    const id = socket.data.room;
    if (id && rooms.has(id)) {
      socket.to(id).emit("player-left");
      rooms.delete(id);
    }
  });
});

server.listen(process.env.PORT || 3000);
