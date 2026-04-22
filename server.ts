import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  const PORT = 3000;

  // Socket.io logic
  const rooms = new Map<string, { code: string; language: string }>();

  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("join-room", ({ roomId, userName }) => {
      socket.join(roomId);
      console.log(`${userName} joined room: ${roomId}`);

      // Send current state if exists
      if (rooms.has(roomId)) {
        socket.emit("sync-state", rooms.get(roomId));
      }

      socket.to(roomId).emit("user-joined", { userName, id: socket.id });
    });

    socket.on("code-change", ({ roomId, code, language }) => {
      rooms.set(roomId, { code, language });
      socket.to(roomId).emit("code-update", { code, language });
    });

    socket.on("cursor-move", ({ roomId, cursor, userName }) => {
      socket.to(roomId).emit("cursor-update", { cursor, userName, id: socket.id });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
