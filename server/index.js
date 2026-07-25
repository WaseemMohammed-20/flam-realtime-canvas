import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const rooms = new Map();

app.get("/health", (_req, res) => res.json({ ok: true }));

io.on("connection", (socket) => {
  socket.on("join-room", ({ roomId, userId, userName }) => {
    socket.join(roomId);

    const roomMembers = rooms.get(roomId) ?? [];
    const nextMembers = roomMembers.filter((member) => member.id !== userId);
    nextMembers.push({ id: userId, name: userName ?? `User ${userId.slice(0, 4)}`, color: `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0")}` });
    rooms.set(roomId, nextMembers);

    socket.data.roomId = roomId;
    socket.data.userId = userId;

    socket.emit("presence", nextMembers);
    socket.to(roomId).emit("presence", nextMembers);
  });

  socket.on("leave-room", ({ roomId }) => {
    if (!roomId) return;
    const roomMembers = rooms.get(roomId) ?? [];
    const nextMembers = roomMembers.filter((member) => member.id !== socket.data.userId);
    rooms.set(roomId, nextMembers);
    socket.leave(roomId);
    socket.to(roomId).emit("presence", nextMembers);
  });

  socket.on("cursor", ({ roomId, userId, cursor }) => {
    socket.to(roomId).emit("cursor", { userId, cursor });
  });

  socket.on("canvas-update", ({ roomId, payload }) => {
    socket.to(roomId).emit("canvas-update", payload);
  });

  socket.on("disconnect", () => {
    const roomId = socket.data.roomId;
    if (!roomId) return;

    const roomMembers = rooms.get(roomId) ?? [];
    const nextMembers = roomMembers.filter((member) => member.id !== socket.data.userId);
    rooms.set(roomId, nextMembers);
    socket.to(roomId).emit("presence", nextMembers);
  });
});

const port = process.env.PORT || 3001;
httpServer.listen(port, () => {
  console.log(`Socket.IO server listening on ${port}`);
});
